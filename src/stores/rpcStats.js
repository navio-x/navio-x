import { reactive } from 'vue'

// Running totals since the app was opened. Only counts are kept, never
// parameters or results (they can contain passphrases, seeds and keys).
export const rpcStats = reactive({
  sent:     0,
  received: 0, // any answer from the node, including RPC errors
  failed:   0, // no answer at all (timeout, connection refused, ...)
})

function track(count, call) {
  rpcStats.sent += count
  const promise = call()
  promise.then(
    () => { rpcStats.received += count },
    (err) => {
      // RPC/HTTP errors carry a numeric code; transport errors a string or none.
      if (err && typeof err.code === 'number') rpcStats.received += count
      else rpcStats.failed += count
    }
  )
  return promise
}

export function trackClient(client) {
  const command = client.command.bind(client)
  client.command = (...args) =>
    track(Array.isArray(args[0]) ? args[0].length : 1, () => command(...args))
  // getBalances() does not go through the instance's command(), so wrap it too.
  const getBalances = client.getBalances.bind(client)
  client.getBalances = (...args) => track(1, () => getBalances(...args))
  return client
}
