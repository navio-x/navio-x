<script setup>
    import { Vue } from 'vue'
    import { isWeb } from './utils/platform.js'
</script>

<template>
    <TitleBar v-if="!isWeb" :network="state === 'ready' ? chain : null" />

    <section
    class="h-screen bg-transparent flex items-center justify-center"
    :class="{ 'pt-9': !isWeb }"
    v-show="state === 'welcome'"
    >
    <div class="px-6 mx-auto max-w-screen-md text-center">

        <!-- Illustration -->
        <div class="flex justify-center mb-6">
         <img
         src="./assets/navio-x.png"
         alt="Navio X"
         class="
         w-[256px]
         h-[256px]
         object-contain
         select-none
         pointer-events-none
         "
         >

     </div>

     <!-- Title -->
     <h1
     class="mb-3 text-4xl font-extrabold tracking-tight md:text-5xl text-white brand"
     >
     Navio X
 </h1>

 <!-- Subtitle -->
 <p class="text-lg text-gray-300">
  Secure desktop wallet for the Navio network
</p>

<!-- Mini description -->
<p class="mt-2 mb-8 text-sm text-gray-300">
  Runs locally on your computer. No cloud services. No user accounts.
</p>

<!-- Single Action -->
<div class="flex justify-center">
  <button
  @click="get_started()"
  class="inline-flex justify-center items-center px-7 py-3 text-base font-medium
  text-white rounded-lg bg-blue-600 hover:bg-blue-700
  focus:ring-4 focus:ring-blue-500/40 transition"
  >
  Continue
  <svg
  class="w-3.5 h-3.5 ml-2"
  xmlns="http://www.w3.org/2000/svg"
  fill="none"
  viewBox="0 0 14 10"
  >
  <path
  stroke="currentColor"
  stroke-linecap="round"
  stroke-linejoin="round"
  stroke-width="2"
  d="M1 5h12m0 0L9 1m4 4L9 9"
  />
</svg>
</button>
</div>
</div>
</section>

<section class="h-screen bg-transparent flex items-center justify-center" :class="{ 'pt-9': !isWeb }" v-show="state=='connection_error'">
    <div class="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 flex flex-col justify-center items-center h-full w-full">
        <div class="flex justify-center items-center">
            <div class="w-24 h-24 rounded-full flex items-center justify-center flex-shrink-0" style="background: linear-gradient(135deg, #dc2626 0%, #f97316 100%);">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12 text-white">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                </svg>
            </div>
        </div>
        <h1 class="mt-5 mb-4 text-4xl font-extrabold tracking-tight leading-none text-white md:text-5xl lg:text-6xl dark:text-white brand">Navio X</h1>
        <p class="mb-8 text-lg font-normal text-gray-300 sm:px-16 lg:px-48 dark:text-gray-200">Connection error</p>
        <p class="mt-5 mb-8 text-sm font-normal text-gray-300 sm:px-16 lg:px-48 dark:text-gray-300">Unable to connect to Navio daemon. Please make sure that the Navio daemon is running and the RPC connection information (rpcuser & rpcpassword) matches the information you entered. Below you can find the command line required to run the Navio daemon (Linux/macOS example).</p>
        <code class="mt-10 p-5 text-sm border text-white glass-card rounded-lg">screen ./naviod --printtoconsole --walletcrosschain -rpcworkqueue=256 -rpcthreads=16 -rpcuser=<span class="text-blue-500">username</span> -rpcpassword=<span class="text-blue-500">password</span></code>
        <div class="mt-10 flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0">
            <button v-on:click="state='setup'" class="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900">
                Try Again
                <svg class="w-3.5 h-3.5 ms-2 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 5h12m0 0L9 1m4 4L9 9"/>
                </svg>
            </button>
            <button v-on:click="downloadBinaries()" :disabled="is_fetching_releases" class="inline-flex justify-center items-center sm:ml-5 py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900 disabled:opacity-60 disabled:cursor-not-allowed">
                {{ is_fetching_releases ? 'Checking GitHub releases…' : 'Download binaries' }}
                <svg v-if="!is_fetching_releases" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-3.5 h-3.5 ms-2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 8.25H7.5a2.25 2.25 0 0 0-2.25 2.25v9a2.25 2.25 0 0 0 2.25 2.25h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25H15M9 12l3 3m0 0 3-3m-3 3V2.25" />
              </svg>
              <svg v-else class="w-3.5 h-3.5 ms-2 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"/>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
          </button>
          <button v-on:click="select_daemon_method()" class="inline-flex justify-center items-center sm:ml-5 py-3 px-5 text-base font-medium text-center text-white rounded-lg glass-btn-secondary focus:outline-none">
              Change Method
          </button>
      </div>
  </div>
</section>
<section class="h-screen bg-transparent" :class="{ 'pt-9': !isWeb }" v-show="state=='download_progress'">
    <div class="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 flex flex-col justify-center items-center h-full w-full">
      <div class="sm:px-16 lg:px-48 mx-auto max-w-screen-xl text-center lg:py-16 flex flex-col justify-center items-center h-full w-full">
        <!-- From Uiverse.io by Z4drus --> 
        <div class="container">
          <div class="slice"></div>
          <div class="slice"></div>
          <div class="slice"></div>
          <div class="slice"></div>
          <div class="slice"></div>
          <div class="slice"></div>
      </div>
      <div class="w-full flex justify-between mt-20">
          <span class="text-base font-medium text-white/90">Downloading binary files for <b>{{friendly_platform(fileinfo.platform)}} {{fileinfo.arch}}</b> from GitHub releases</span>
          <span id="progress-text" class="text-sm font-medium text-white/90">0%</span>
      </div>
      <div class="w-full bg-white/[0.16] rounded-full h-2">
          <div id="progress-bar" class="h-2 rounded-full transition-all" style="width: 0%; background: linear-gradient(90deg, #7c3aed, #3b82f6);"></div>
      </div>
  </div>
</div>
</section>

<section class="h-screen bg-transparent flex items-center justify-center" :class="{ 'pt-9': !isWeb }" v-show="state=='update_daemon'">
  <div class="px-6 mx-auto max-w-screen-sm text-center w-full">
    <div class="mb-8 flex justify-center">
      <div class="relative">
        <div class="absolute inset-0 rounded-full blur-2xl opacity-50" :style="{ background: updateStep === 'error' ? 'radial-gradient(circle, #dc2626 0%, transparent 70%)' : 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }"></div>
        <div class="relative w-20 h-20 rounded-2xl flex items-center justify-center" :style="{ background: updateStep === 'error' ? 'linear-gradient(135deg, #dc2626 0%, #f97316 100%)' : 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)', boxShadow: '0 8px 30px rgba(124,58,237,0.35)' }">
          <svg v-if="updateStep === 'error'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-9 h-9 text-white">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
          <svg v-else-if="updateStep === 'done'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-9 h-9 text-white">
            <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
          <svg v-else class="w-9 h-9 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
          </svg>
        </div>
      </div>
    </div>

    <h1 class="mb-3 text-3xl font-extrabold tracking-tight text-white brand">
      {{ updateStep === 'error' ? 'Update Failed' : updateStep === 'done' ? 'Update Complete' : 'Updating Navio Core' }}
      <template v-if="updateTargetTag && updateStep !== 'error'"> {{ updateTargetTag }}</template>
    </h1>
    <p class="mb-10 text-base text-gray-300">
      <template v-if="updateStep === 'error'">{{ updateError }}</template>
      <template v-else-if="updateStep === 'downloading'">Downloading the update from GitHub releases…</template>
      <template v-else-if="updateStep === 'extracting'">Extracting update files…</template>
      <template v-else-if="updateStep === 'stopping'">Stopping the running daemon…</template>
      <template v-else-if="updateStep === 'stopping-staker'">Stopping the staking process…</template>
      <template v-else-if="updateStep === 'installing'">Installing the new binaries…</template>
      <template v-else-if="updateStep === 'restarting'">Restarting the daemon…</template>
      <template v-else-if="updateStep === 'done'">Navio Core was updated and the daemon is running again.</template>
      <template v-else>Please wait…</template>
    </p>

    <div v-if="updateStep === 'downloading'" class="w-full">
      <div class="w-full flex justify-between mb-1.5">
        <span class="text-xs text-white/60">Progress</span>
        <span id="update-progress-text" class="text-xs text-white/60">0%</span>
      </div>
      <div class="w-full bg-white/[0.16] rounded-full h-1.5">
        <div id="update-progress-bar" class="h-1.5 rounded-full transition-all" style="width: 0%; background: linear-gradient(90deg, #7c3aed, #3b82f6);"></div>
      </div>
    </div>

    <button v-if="updateStep === 'error'" @click="state='ready'" class="inline-flex justify-center items-center py-2.5 px-5 text-sm font-medium text-white rounded-lg bg-blue-700 hover:bg-blue-800 focus:outline-none">
      Back to Dashboard
    </button>
  </div>
</section>

<section class="min-h-screen bg-transparent flex flex-col items-center justify-center px-4" :class="{ 'pt-9': !isWeb }" v-show="state=='select_binary'">
  <div class="w-full max-w-3xl">
    <div class="flex items-center justify-between gap-4 mb-2">
      <h1 class="text-3xl md:text-4xl font-extrabold tracking-tight text-white brand">Select a Binary</h1>
      <a
        href="https://github.com/nav-io/navio-core"
        target="_blank"
        rel="noopener"
        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white/70 border border-white/[0.12] hover:text-white hover:bg-white/[0.08] transition-colors shrink-0"
      >
        <svg viewBox="0 0 16 16" class="w-4 h-4" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
        GitHub
      </a>
    </div>
    <p class="mb-6 text-gray-200">
      Choose a compatible build from GitHub releases for
      <b class="text-white">{{ friendly_platform(binarySelectionInfo.platform) }} {{ binarySelectionInfo.arch }}</b>.
    </p>

    <div class="rounded-xl overflow-hidden border border-white/[0.10]" style="background: linear-gradient(160deg, rgba(20,14,48,0.97) 0%, rgba(13,17,40,0.97) 100%); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);">
      <div class="max-h-[420px] overflow-y-auto">
        <table class="w-full text-sm text-left">
          <thead>
            <tr>
              <th class="sticky top-0 z-10 px-4 py-3 whitespace-nowrap text-[11px] font-semibold uppercase tracking-widest text-white/40" style="background: rgb(20,16,46); border-bottom: 1px solid rgba(255,255,255,0.08);">Version</th>
              <th class="sticky top-0 z-10 px-4 py-3 text-[11px] font-semibold uppercase tracking-widest text-white/40" style="background: rgb(20,16,46); border-bottom: 1px solid rgba(255,255,255,0.08);">Filename</th>
              <th class="sticky top-0 z-10 px-4 py-3 whitespace-nowrap text-[11px] font-semibold uppercase tracking-widest text-white/40" style="background: rgb(20,16,46); border-bottom: 1px solid rgba(255,255,255,0.08);">Date</th>
              <th class="sticky top-0 z-10 px-4 py-3 whitespace-nowrap text-[11px] font-semibold uppercase tracking-widest text-white/40" style="background: rgb(20,16,46); border-bottom: 1px solid rgba(255,255,255,0.08);">Size</th>
              <th class="sticky top-0 z-10 px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-widest text-white/40" style="background: rgb(20,16,46); border-bottom: 1px solid rgba(255,255,255,0.08);">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="bin in availableBinaries" :key="bin.tag + '-' + bin.name" class="border-t border-white/[0.07] hover:bg-white/[0.04] transition-colors">
              <td class="px-4 py-3 whitespace-nowrap">
                <a
                  v-if="bin.tagUrl"
                  :href="bin.tagUrl"
                  target="_blank"
                  rel="noopener"
                  class="inline-block px-2 py-0.5 text-[11px] font-mono font-semibold rounded bg-violet-500/20 text-violet-300 border border-violet-500/30 hover:bg-violet-500/30 transition-colors"
                >{{ bin.tag || '—' }}</a>
                <span v-else class="inline-block px-2 py-0.5 text-[11px] font-mono font-semibold rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">{{ bin.tag || '—' }}</span>
                <span
                  v-if="bin.latest"
                  class="ml-2 inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide rounded-full bg-green-500/20 text-green-300 border border-green-500/40 align-middle"
                >latest</span>
              </td>
              <td class="px-4 py-3 font-mono text-white/85 break-all text-sm">{{ bin.name }}</td>
              <td class="px-4 py-3 whitespace-nowrap text-white/55">{{ format_listing_date(bin) }}</td>
              <td class="px-4 py-3 whitespace-nowrap text-white/55">{{ bin.size || '—' }}</td>
              <td class="px-4 py-3 text-right whitespace-nowrap">
                <button
                  v-if="bin.notes"
                  @click="show_release_notes(bin)"
                  title="What's changed"
                  class="inline-flex justify-center items-center w-8 h-8 mr-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors align-middle"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                  </svg>
                </button>
                <button
                  @click="select_binary(bin)"
                  class="inline-flex justify-center items-center py-1.5 px-4 text-sm font-semibold text-white rounded-lg transition-opacity hover:opacity-80 align-middle"
                  style="background: linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%);"
                >Download</button>
              </td>
            </tr>
            <tr v-if="!availableBinaries.length">
              <td colspan="5" class="px-4 py-6 text-center text-white/50">No compatible binaries found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="mt-6 flex justify-end">
      <button
        @click="state='select_daemon_method'"
        class="py-2 px-5 text-sm font-medium rounded-lg glass-btn-secondary focus:outline-none"
      >Back</button>
    </div>
  </div>
</section>

<section class="h-full w-full bg-transparent overflow-auto" :class="{ 'pt-9': !isWeb }" v-show="state=='agreement'">
    <div class="px-10 pt-6 pb-10 mx-auto max-w-screen-xl">
        <p class="mb-4 text-4xl font-extrabold tracking-tight leading-none text-white">License Agreement</p>
        <div class="w-full h-full text-white">
          <p>
            This is a binding Agreement between Navio Developers (“Navio” or “We”) and the person, persons, or entity (“You” or “Your”) using the service, Software, or application (“Software”).
        </p>
        <p class="text-xl font-bold mt-5">
            RIGHTS AND OBLIGATIONS
        </p>
        <p>
            Navio provides the Software solely on the terms and conditions set forth in this Agreement and on the condition that You accept and comply with them. By using the Software You (a) accept this Agreement and agree that You are legally bound by its terms; and (b) represent and warrant that: (i) You are of legal age to enter into a binding agreement; and (ii) if You are a corporation, governmental organization or other legal entity, You have the right, power and authority to enter into this Agreement on behalf of the corporation, governmental organization or other legal entity and bind them to these terms.
        </p>
        <p>
            This Software functions as a free, open source, and multi-signature digital wallet. The Software does not constitute an account where We or other third parties serve as financial intermediaries or custodians of Your Navio(s).
        </p>
        <p>
            While the Software has undergone beta testing and continues to be improved by feedback from the open-source user and developer community, We cannot guarantee there will not be bugs in the Software. You acknowledge that Your use of this Software is at Your own discretion and in compliance with all applicable laws. You are responsible for safekeeping Your passwords, private key pairs, PINs, and any other codes You use to access the Software.
        </p>
        <p>
            IF YOU LOSE ACCESS TO YOUR NAVIO-X WALLET OR YOUR ENCRYPTED PRIVATE KEYS AND YOU HAVE NOT SEPARATELY STORED A BACKUP OF YOUR WALLET AND CORRESPONDING PASSWORD, YOU ACKNOWLEDGE AND AGREE THAT ANY NAV YOU HAVE ASSOCIATED WITH THAT WALLET WILL BECOME INACCESSIBLE. All transaction requests are irreversible. The authors of the Software, employees and affiliates of NAVIO, copyright holders, and NAVIO cannot retrieve Your private keys or passwords if You lose or forget them and cannot guarantee transaction confirmation as they do not have control over the Navio network.
        </p>
        <p class="text-xl font-bold mt-5">
            DISCLAIMER
        </p>
        <p>
            THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OF THE SOFTWARE, EMPLOYEES AND AFFILIATES OF NAVIO, COPYRIGHT HOLDERS, OR NAVIO BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
        </p>
        <p>
            IN NO EVENT WILL NAVIO OR ITS AFFILIATES, OR ANY OF ITS OR THEIR RESPECTIVE SERVICE PROVIDERS, BE LIABLE TO YOU OR ANY THIRD PARTY FOR ANY USE, INTERRUPTION, DELAY OR INABILITY TO USE THE SOFTWARE, LOST REVENUES OR PROFITS, DELAYS, INTERRUPTION OR LOSS OF SERVICES, BUSINESS OR GOODWILL, LOSS OR CORRUPTION OF DATA, LOSS RESULTING FROM SYSTEM OR SYSTEM SERVICE FAILURE, MALFUNCTION OR SHUTDOWN, FAILURE TO ACCURATELY TRANSFER, READ OR TRANSMIT INFORMATION, FAILURE TO UPDATE OR PROVIDE CORRECT INFORMATION, SYSTEM INCOMPATIBILITY OR PROVISION OF INCORRECT COMPATIBILITY INFORMATION OR BREACHES IN SYSTEM SECURITY, OR FOR ANY CONSEQUENTIAL, INCIDENTAL, INDIRECT, EXEMPLARY, SPECIAL OR PUNITIVE DAMAGES, WHETHER ARISING OUT OF OR IN CONNECTION WITH THIS AGREEMENT, BREACH OF CONTRACT, TORT (INCLUDING NEGLIGENCE) OR OTHERWISE, REGARDLESS OF WHETHER SUCH DAMAGES WERE FORESEEABLE AND WHETHER OR NOT WE WERE ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
        </p>
        <p class="text-xl font-bold mt-5">
            INTELLECTUAL PROPERTY
        </p>
        <p>
            We retain all right, title, and interest in and to the Content and all of Navio’s brands, logos, and trademarks, including, but not limited to, Navio, Navio-X Wallet, and variations of the wording of the aforementioned brands, logos, and trademarks.
        </p>
        <p class="text-xl font-bold mt-5">
            CHOICE OF LAW
        </p>
        <p>
            This Agreement, and its application and interpretation, shall be governed exclusively by the laws of the State of Georgia, without regard to its conflict of law rules. You consent to the exclusive jurisdiction of the federal and state courts located in or near Atlanta, Georgia for any dispute arising under this Agreement.
        </p>
        <p class="text-xl font-bold mt-5">
            SEVERABILITY
        </p>
        <p>
            In the event any court shall declare any section or sections of this Agreement invalid or void, such declaration shall not invalidate the entire Agreement and all other paragraphs of the Agreement shall remain in full force and effect.
        </p>
        <p class="text-xl font-bold mt-5">
            BINDING AGREEMENT
        </p>
        <p>
            The terms and provisions of this Agreement are binding upon Your heirs, successors, assigns, and other representatives. This Agreement may be executed in counterparts, each of which shall be considered to be an original, but both of which constitute the same Agreement.
        </p>
        <p>
            You assume any and all risks associated with the use of the Software. We reserve the right to modify this Agreement from time to time.
        </p>
    </div>
    <div class="flex justify-center mt-8">
        <button v-on:click="accept_agreement()" class="inline-flex items-center gap-2 py-2 px-5 text-sm font-semibold text-white rounded-lg bg-blue-600 hover:bg-blue-700 focus:outline-none transition-colors">
            I Agree
            <svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 5h12m0 0L9 1m4 4L9 9"/>
            </svg>
        </button>
    </div>
</div>
</section>

<NetworkSelector
v-show="state=='select_network'"
:networks="networks"
:current="network"
@select="on_network_selected"
@back="state='agreement'"
/>

<section
  class="min-h-screen bg-transparent flex flex-col items-center justify-center relative"
  :class="{ 'pt-9': !isWeb }"
  v-show="state=='select_daemon_method'"
>
  <button
    v-if="setupComplete"
    @click="state='settings_standalone'"
    title="Settings"
    class="absolute right-4 w-10 h-10 flex items-center justify-center text-white/50 hover:text-white/80 transition-colors glass-btn-secondary rounded-lg focus:outline-none"
    :class="isWeb ? 'top-4' : 'top-12'"
  >
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
      <path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.02-.397-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.28z" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  </button>

  <div class="mb-8 flex justify-center">
    <div class="relative">
      <div class="absolute inset-0 rounded-full blur-2xl opacity-50" style="background: radial-gradient(circle, #8b5cf6 0%, transparent 70%);"></div>
      <div class="relative w-20 h-20 rounded-2xl flex items-center justify-center" style="background: linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%); box-shadow: 0 8px 30px rgba(124,58,237,0.35);">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-10 h-10 text-white">
          <path stroke-linecap="round" stroke-linejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.019.02a.75.75 0 11-1.06-1.061l.02-.019a.75.75 0 011.06 1.06z" />
        </svg>
      </div>
    </div>
  </div>

  <div class="px-4 w-full text-center" :class="binaryExists ? 'max-w-4xl' : 'max-w-screen-sm'">
    <h1 class="mb-3 text-4xl font-extrabold tracking-tight text-white brand">
      Choose a method
    </h1>
    <p class="mb-10 text-base text-gray-300">
      Download the official Navio binaries automatically, or connect to a node you manage yourself.
    </p>

    <div class="grid grid-cols-1 gap-4" :class="binaryExists ? 'sm:grid-cols-3' : 'sm:grid-cols-2'">
      <!-- Download Binaries -->
      <button
        @click="downloadBinaries()"
        :disabled="is_fetching_releases"
        class="glass-card glass-card-hover rounded-xl p-5 text-left flex flex-col items-start gap-3 cursor-pointer transition-all focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed"
        style="border-color: rgba(139,92,246,0.40);"
      >
        <div class="flex items-center justify-between w-full">
          <div class="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0" style="background: linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%);">
            <svg v-if="!is_fetching_releases" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6 text-white">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            <svg v-else class="w-5 h-5 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
          </div>
          <span v-if="!is_fetching_releases && !binaryExists" class="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-green-500/20 text-green-300 border border-green-500/30">Recommended</span>
        </div>
        <div>
          <p class="text-white font-semibold text-sm">{{ is_fetching_releases ? 'Checking GitHub releases…' : 'Download Binaries' }}</p>
          <p class="text-gray-400 text-xs mt-1 leading-relaxed">Automatically fetch the latest official Navio binaries from GitHub releases.</p>
        </div>
      </button>

      <!-- Start with current binaries -->
      <button
        v-if="binaryExists"
        @click="startWithCurrentBinaries()"
        :disabled="is_starting_daemon"
        class="glass-card glass-card-hover rounded-xl p-5 text-left flex flex-col items-start gap-3 cursor-pointer transition-all focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed"
        style="border-color: rgba(16,185,129,0.40);"
      >
        <div class="flex items-center justify-between w-full">
          <div class="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0" style="background: linear-gradient(135deg, #059669 0%, #10b981 100%);">
            <svg v-if="!is_starting_daemon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6 text-white">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 010 1.972l-11.54 6.347a1.125 1.125 0 01-1.667-.986V5.653z" />
            </svg>
            <svg v-else class="w-5 h-5 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
          </div>
          <span v-if="!is_starting_daemon" class="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-green-500/20 text-green-300 border border-green-500/30">Recommended</span>
        </div>
        <div>
          <p class="text-white font-semibold text-sm">{{ is_starting_daemon ? 'Starting daemon…' : 'Start with Current Binaries' }}</p>
          <p class="text-gray-400 text-xs mt-1 leading-relaxed">Use the Navio binaries already installed on this device without downloading again.</p>
        </div>
      </button>

      <!-- Manual Connection -->
      <button
        @click="state='setup'"
        class="glass-card glass-card-hover rounded-xl p-5 text-left flex flex-col items-start gap-3 cursor-pointer transition-all focus:outline-none"
      >
        <div class="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 bg-white/10">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6 text-white/80">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
          </svg>
        </div>
        <div>
          <p class="text-white font-semibold text-sm">Manual Connection</p>
          <p class="text-gray-400 text-xs mt-1 leading-relaxed">Connect to a Navio node you started yourself using custom RPC credentials.</p>
        </div>
      </button>
    </div>

    <!-- Secondary actions -->
    <div v-if="!setupComplete && binDir" class="mt-5 flex justify-center">
      <button
        @click="open_bin_directory()"
        class="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white/80 transition-colors glass-btn-secondary rounded-lg px-4 py-2 focus:outline-none"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 00-1.883 2.542l.857 6a2.25 2.25 0 002.227 1.932H19.05a2.25 2.25 0 002.227-1.932l.857-6a2.25 2.25 0 00-1.883-2.542m-16.5 0V6A2.25 2.25 0 016 3.75h3.879a1.5 1.5 0 011.06.44l2.122 2.12a1.5 1.5 0 001.06.44H18A2.25 2.25 0 0120.25 9v.776" />
        </svg>
        Open Binaries Folder
      </button>
    </div>
  </div>
</section>

<section
  class="h-screen bg-transparent"
  :class="{ 'pt-9': !isWeb }"
  v-show="state=='settings_standalone'"
>
  <SettingsView standalone @back="state='select_daemon_method'" />
</section>

<section class="h-screen bg-transparent" :class="{ 'pt-9': !isWeb }" v-show="state=='setup'">
  <div class="flex flex-col items-center justify-center px-6 py-4 mx-auto h-full">
    <div class="w-full rounded-xl border sm:max-w-md" style="background: linear-gradient(160deg, rgba(34,26,68,0.95) 0%, rgba(22,28,58,0.95) 100%); border-color: rgba(255,255,255,0.18); backdrop-filter: blur(16px);">
      <div class="p-5 space-y-3">
        <h1 class="text-lg font-bold leading-tight tracking-tight text-white">Manual Connection</h1>
        <p class="text-xs text-white/60">Enter the RPC details you set when starting the Navio daemon.</p>
        <div class="space-y-3">
          <div>
            <label class="block mb-1 text-xs font-medium text-white/80">Network</label>
            <div class="flex gap-4">
              <label v-for="net in networks" :key="net.name" class="flex items-center gap-2 cursor-pointer">
                <input type="radio" v-model="network" :value="net.name" class="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 focus:ring-blue-500 focus:ring-2">
                <span class="text-sm text-white">{{ net.label }}</span>
                <span class="text-xs text-zinc-400">({{ net.port }})</span>
              </label>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label for="host" class="block mb-1 text-xs font-medium text-white/80">Host</label>
              <input type="text" v-model="host" id="host" class="glass-input block w-full p-2 text-sm rounded-lg" required="">
            </div>
            <div>
              <label for="port" class="block mb-1 text-xs font-medium text-white/80">Port</label>
              <input type="text" v-model="port" id="port" class="glass-input block w-full p-2 text-sm rounded-lg" required="">
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label for="username" class="block mb-1 text-xs font-medium text-white/80">Username</label>
              <input type="text" v-model="username" id="username" class="glass-input block w-full p-2 text-sm rounded-lg" required="">
            </div>
            <div>
              <label for="password" class="block mb-1 text-xs font-medium text-white/80">Password</label>
              <input type="password" v-model="password" id="password" class="glass-input block w-full p-2 text-sm rounded-lg" required="">
            </div>
          </div>
          <div class="flex items-center gap-5">
            <label class="flex items-center gap-2 cursor-pointer">
              <input id="remember" v-model="remember" type="checkbox" class="w-4 h-4 rounded accent-violet-500 bg-white/10 border border-white/20">
              <span class="text-sm text-white">Remember me</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer">
              <input id="auto_login" v-model="auto_login" type="checkbox" class="w-4 h-4 rounded accent-violet-500 bg-white/10 border border-white/20">
              <span class="text-sm text-white">Auto login</span>
            </label>
          </div>
          <button :disabled="!username||!password" v-on:click="connect(true)" class="w-full text-white disabled:opacity-40 font-medium rounded-lg text-sm px-5 py-2.5 text-center bg-blue-700 hover:bg-blue-800 focus:outline-none transition">Connect</button>
          <button v-on:click="select_daemon_method()" class="w-full font-medium rounded-lg text-sm px-5 py-2 text-center glass-btn-secondary focus:outline-none">Back</button>
        </div>
      </div>
    </div>
  </div>
</section>

<div class="flex items-center justify-center h-screen bg-transparent" :class="{ 'pt-9': !isWeb }" v-show="state=='connected'">
    <div class="relative p-6 text-center rounded-2xl shadow-2xl sm:p-8 glass-card">
        <div class="w-14 h-14 rounded-full bg-green-900/60 border border-green-500/30 p-2 flex items-center justify-center mx-auto mb-3.5">
            <svg aria-hidden="true" class="w-8 h-8 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
            <span class="sr-only">Success</span>
        </div>
        <p class="mb-4 text-3xl text-white dark:text-white">Congratulations!</p>
        <p class="mb-4 text-lg font-semibold text-white dark:text-white">Successfully connected to Navio daemon.</p>
        <button v-on:click="state='ready'" data-modal-toggle="successModal" type="button" class="py-2 px-3 text-sm font-medium text-center text-white rounded-lg bg-blue-700 hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-primary-300 dark:focus:ring-primary-900">
            Continue
        </button>
    </div>
</div>

<div id="nav" v-show="state=='ready'">
  <!-- Mobile menu toggle (hidden at sm and up, where the sidebar is always visible) -->
  <button type="button" @click="sidebarOpen = !sidebarOpen"
    class="sm:hidden fixed z-50 inline-flex items-center justify-center w-9 h-9 rounded-lg glass-btn-secondary text-white focus:outline-none"
    :class="[sidebarOpen ? 'left-5' : 'left-3', isWeb ? (sidebarOpen ? 'top-5' : 'top-3') : (sidebarOpen ? 'top-14' : 'top-11')]"
    aria-label="Toggle menu" :aria-expanded="sidebarOpen">
    <PhX v-if="sidebarOpen" :size="20" weight="bold" />
    <PhList v-else :size="20" weight="bold" />
  </button>

  <!-- Backdrop for the mobile off-canvas sidebar -->
  <div v-if="sidebarOpen" @click="sidebarOpen = false" class="sm:hidden fixed inset-0 z-30 bg-black/50"></div>

  <!-- Floating panel: 12px from the window edge, the title bar (36px) and the status bar -->
  <aside id="default-sidebar"
    class="fixed left-3 bottom-14 z-40 w-60 flex flex-col overflow-hidden rounded-2xl sidebar-glass transition-transform duration-300 ease-in-out sm:translate-x-0"
    :class="[isWeb ? 'top-3' : 'top-12', sidebarOpen ? 'translate-x-0' : '-translate-x-[calc(100%+1.5rem)]']"
    aria-label="Sidebar">

    <!-- Ambient glow blobs -->
    <div class="pointer-events-none absolute inset-0 overflow-hidden">
      <div class="absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-violet-600/20 rounded-full blur-3xl"></div>
      <div class="absolute bottom-32 -left-8 w-36 h-36 bg-blue-600/15 rounded-full blur-3xl"></div>
  </div>

  <!-- Main nav -->
  <nav class="relative flex-1 overflow-y-auto px-3 pt-14 sm:pt-3 pb-3">
      <router-link to="/home"
      class="nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/[0.12] transition-all text-sm font-medium mb-0.5"
      active-class="nav-item-active">
        <PhHouse :size="19" weight="duotone" class="shrink-0" />
        <span>Home</span>
      </router-link>

      <router-link to="/wallets"
      class="nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/[0.12] transition-all text-sm font-medium mb-0.5"
      active-class="nav-item-active">
        <PhWallet :size="19" weight="duotone" class="shrink-0" />
        <span>Wallets</span>
      </router-link>

      <router-link to="/send"
      class="nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/[0.12] transition-all text-sm font-medium mb-0.5"
      active-class="nav-item-active">
        <PhPaperPlaneTilt :size="19" weight="duotone" class="shrink-0" />
        <span>Send</span>
      </router-link>

      <router-link to="/receive"
      class="nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/[0.12] transition-all text-sm font-medium mb-0.5"
      active-class="nav-item-active">
        <PhArrowCircleDown :size="19" weight="duotone" class="shrink-0" />
        <span>Receive</span>
      </router-link>

      <router-link to="/address-book"
      class="nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/[0.12] transition-all text-sm font-medium mb-0.5"
      active-class="nav-item-active">
        <PhAddressBook :size="19" weight="duotone" class="shrink-0" />
        <span>Address Book</span>
      </router-link>

      <router-link to="/history"
      class="nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/[0.12] transition-all text-sm font-medium mb-0.5"
      active-class="nav-item-active">
        <PhClockCounterClockwise :size="19" weight="duotone" class="shrink-0" />
        <span>History</span>
      </router-link>

      <router-link to="/staking"
      class="nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/[0.12] transition-all text-sm font-medium mb-0.5"
      active-class="nav-item-active">
        <PhDatabase :size="19" weight="duotone" class="shrink-0" />
        <span>Staking</span>
      </router-link>

      <div class="my-3 border-t border-white/[0.14]"></div>
      <p class="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-white/45">Tools</p>

      <router-link to="/console"
      class="nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/[0.12] transition-all text-sm font-medium mb-0.5"
      active-class="nav-item-active">
        <PhTerminalWindow :size="19" weight="duotone" class="shrink-0" />
        <span>Console</span>
      </router-link>

      <router-link to="/settings"
      class="nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/[0.12] transition-all text-sm font-medium mb-0.5"
      active-class="nav-item-active">
        <PhGearSix :size="19" weight="duotone" class="shrink-0" />
        <span>Settings</span>
      </router-link>

      <router-link to="/about"
      class="nav-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/[0.12] transition-all text-sm font-medium"
      active-class="nav-item-active">
        <PhInfo :size="19" weight="duotone" class="shrink-0" />
        <span>About</span>
      </router-link>
</nav>

</aside>

<div class="sm:ml-64 overflow-y-auto" :class="isWeb ? 'h-[calc(100vh-56px)] pt-16 sm:pt-0' : 'h-[calc(100vh-92px)] mt-9 pt-14 sm:pt-0'">
  <router-view />
</div>

<!-- Floating status bar (32px high, 12px from the edges): scrolls sideways when the window is too narrow for every item -->
<footer aria-label="Node status"
  class="status-bar fixed bottom-3 inset-x-3 z-20 h-8 px-4 rounded-2xl flex items-center gap-4 overflow-x-auto whitespace-nowrap text-[11px] text-white/55">
  <template v-if="chain">
    <span class="flex items-center gap-2">
      <span :class="$store.state.active_wallet ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]' : 'bg-white/20'" class="w-1.5 h-1.5 rounded-full shrink-0 transition-all"></span>
      <span class="text-white/90 font-medium truncate max-w-[10rem]" :title="$store.state.active_wallet">{{ $store.state.active_wallet || 'No wallet selected' }}</span>
    </span>
    <span class="flex items-center gap-2">
      <span class="flex items-center gap-1.5">
        <component :is="blocks == headers ? 'PhCheckCircle' : 'PhArrowsClockwise'" :size="14" class="shrink-0" :class="{ 'animate-spin': blocks != headers }" aria-hidden="true" />
        {{ blocks == headers ? 'Synced' : 'Syncing...' }}
      </span>
      <span class="w-16 bg-white/[0.16] rounded-full h-1">
        <span class="block h-1 rounded-full transition-all duration-500 progress-gradient" :style="{ width: get_sync_percent() + '%' }"></span>
      </span>
      <span :class="blocks == headers ? 'text-emerald-400' : 'text-violet-400'" class="font-semibold">{{ get_sync_percent() }}%</span>
    </span>
    <span class="flex items-center gap-1.5">
      <PhCube :size="14" class="shrink-0" aria-hidden="true" />
      <a href="https://blocks.nav.io" target="_blank" rel="noopener" class="hover:text-white/80 transition-colors">Blocks</a>
      <span class="font-mono">
        <span class="text-white/80">{{ blocks.toLocaleString() }}</span>
        <span class="text-white/45 mx-1">/</span>
        <span :class="blocks == headers ? 'text-emerald-400/70' : 'text-violet-400/70'">{{ headers.toLocaleString() }}</span>
      </span>
    </span>
    <span v-if="lastBlockTime" class="flex items-center gap-1.5"><PhClock :size="14" class="shrink-0" aria-hidden="true" />Last block <span class="font-mono text-white/80" :title="new Date(lastBlockTime * 1000).toLocaleString()">{{ format_time_ago(lastBlockTime) }}</span></span>
    <span class="flex items-center gap-1.5"><PhGauge :size="14" class="shrink-0" aria-hidden="true" />Difficulty <span class="font-mono text-white/80" :title="difficulty">{{ format_difficulty(difficulty) }}</span></span>
    <span v-if="mempoolTxids.length" class="flex items-center gap-1.5"><PhStack :size="14" class="shrink-0" aria-hidden="true" />Mempool
      <button type="button" @click="show_mempool()" class="font-mono text-violet-300 hover:text-violet-200 transition-colors focus:outline-none">{{ mempoolTxids.length }} tx</button>
    </span>
    <span class="flex items-center gap-4 ml-auto">
      <router-link to="/peers" class="flex items-center gap-1.5 text-white/90 hover:text-white/80 transition-colors" :title="'Protocol: ' + networkinfo.protocolversion">
        <PhShareNetwork :size="14" class="shrink-0" aria-hidden="true" />
        {{ networkinfo.connections ? networkinfo.connections + ' peer' + (networkinfo.connections > 1 ? 's' : '') : 'No peers' }}
      </router-link>
      <span class="flex items-center gap-1.5 capitalize font-medium"><PhGlobe :size="14" class="shrink-0" aria-hidden="true" />{{ chain }}</span>
      <span v-if="networkinfo.subversion" class="flex items-center gap-1.5">
        <PhTag :size="14" class="shrink-0" aria-hidden="true" />
        <span class="text-white/45">{{ formatSubversion(networkinfo.subversion) }}</span>
        <button v-if="latestRelease && isLatestVersion()" @click="show_release_notes(latestRelease, { upToDate: true })" type="button"
          class="text-emerald-400 hover:text-emerald-300 transition-colors focus:outline-none" title="You are using the latest version of Navio Core">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-3 h-3">
            <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
        </button>
        <button v-else-if="latestRelease" @click="show_release_notes(latestRelease, { allowUpdate: $store.state.is_daemon_auto_started })" type="button"
          class="transition-colors focus:outline-none"
          :class="updateAttentionActive ? 'text-violet-400 animate-pulse' : 'text-violet-400 hover:text-violet-300'"
          :title="'Latest release: ' + latestRelease.tag">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-3 h-3">
            <path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
          </svg>
        </button>
      </span>
    </span>
  </template>
  <span v-else class="flex items-center gap-2">
    <svg class="w-3.5 h-3.5 text-violet-400 animate-spin shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
    </svg>
    <span class="text-white/90">Initializing...</span>
  </span>
</footer>
</div>


</template>
<script>
    import { ipcRenderer } from 'electron';
    import { getCurrentInstance } from 'vue';
    import Swal from 'sweetalert2';
    import '@sweetalert2/theme-dark/dark.scss';
    import Client from 'bitcoin-core';
    import { isWeb } from './utils/platform.js';
    import NetworkSelector from './views/network.vue';
    import SettingsView from './views/settings.vue';
    import TitleBar from './components/TitleBar.vue';
    import { trackClient } from './stores/rpcStats.js';
    import {
        PhHouse, PhWallet, PhPaperPlaneTilt, PhArrowCircleDown,
        PhClockCounterClockwise, PhDatabase, PhTerminalWindow,
        PhGearSix, PhInfo, PhList, PhX, PhAddressBook,
          PhCheckCircle, PhArrowsClockwise, PhCube, PhClock, PhGauge, PhStack,
          PhShareNetwork, PhGlobe, PhTag
    } from '@phosphor-icons/vue';
    const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 5000,
        timerProgressBar: true,
    })
    export default {
      components: {
          NetworkSelector, SettingsView, TitleBar,
          PhHouse, PhWallet, PhPaperPlaneTilt, PhArrowCircleDown,
          PhClockCounterClockwise, PhDatabase, PhTerminalWindow,
          PhGearSix, PhInfo, PhList, PhX, PhAddressBook,
          PhCheckCircle, PhArrowsClockwise, PhCube, PhClock, PhGauge, PhStack,
          PhShareNetwork, PhGlobe, PhTag
      },
      data() {
        const networks = [
          { name: 'mainnet', label: 'Mainnet', port: 48471, communityNode: 'mainnet-navio.nav.community', description: 'The live Navio network. Transactions here use real NAV with real value.' },
          { name: 'testnet', label: 'Testnet', port: 33677, communityNode: 'testnet-navio.nav.community', description: 'Development and testing network. Use this to try features without risking real NAV.' },
      ];
      const savedNetwork = localStorage.getItem('network') || 'mainnet';
      const savedPort    = localStorage.getItem('port')    || (networks.find(n => n.name === savedNetwork)?.port ?? 48471);
      return {
          networks,
          app:null,
          state: "",
          sidebarOpen: false,
          username:"",
          password:"",
          host: localStorage.getItem('host') || "localhost",
          port: savedPort,
          network: savedNetwork,
          blocks:0,
          headers:0,
          difficulty:0,
          chain:undefined,
          networkinfo:{},
          mempoolTxids:[],
          lastBlockTime:0,
          remember:false,
          auto_login:false,
          is_downloading:false,
          is_fetching_releases:false,
          latestRelease: null,
          isUpdatingBinary: false,
          updateStep: null,
          updateError: null,
          updateTargetTag: '',
          updateProgress: 0,
          fileinfo:{},
          availableBinaries: [],
          binarySelectionInfo: { platform: '', arch: '' },
          binDir: null,
          binaryExists: false,
          is_starting_daemon: false,
          setupComplete: false,
          autoStakingAttempted: false,
          updateAttentionActive: false,
      }
  },
  computed: {
    hasUpdateAvailable() {
      return !!(this.latestRelease && this.networkinfo.subversion && !this.isLatestVersion());
    }
  },
  watch: {
    network(val) {
      const found = this.networks.find(n => n.name === val);
      if (found) this.port = found.port;
    },
    '$store.state.active_wallet'(val) {
      if (this.client) this.client.wallet = val;
      if (val && !this.autoStakingAttempted && this.$store.state.auto_start_staking && !this.$store.state.is_staking_active) {
        this.autoStakingAttempted = true;
        this.try_auto_start_staking();
      }
    },
    hasUpdateAvailable(val, oldVal) {
      if (val && !oldVal) {
        this.updateAttentionActive = true;
        clearTimeout(this._updateAttentionTimer);
        this._updateAttentionTimer = setTimeout(() => { this.updateAttentionActive = false; }, 5000);
      }
    },
    '$route'() {
      this.sidebarOpen = false;
    }
  },
methods: {
    friendly_platform: function(p) {
        const names = { win32: 'Windows', darwin: 'macOS', linux: 'Linux' };
        return names[p] || p;
    },
    try_auto_start_staking: function() {
        if (this.$store.state.is_daemon_auto_started) {
            console.log("Auto-starting staking for wallet " + this.$store.state.active_wallet);
            this.$store.commit('set_staking_auto_started', true);
            ipcRenderer.invoke('start-staker', this.$store.state.network, this.$store.state.active_wallet, this.$store.state.rpcuser, this.$store.state.rpcpassword);
        } else {
            Toast.fire({
                theme:'dark',
                icon: 'info',
                title: "Auto-start staking is enabled, but you're connected manually. Start the staker yourself from the Staking page."
            });
        }
    },
    open_bin_directory: function() {
        ipcRenderer.invoke('shell-open-folder', this.binDir);
    },
    get_started: function() {
        this.state='agreement';
    },
    get_sync_percent: function() {
        return (this.blocks?parseFloat((this.blocks*100)/this.headers).toFixed(2):0);
    },
    select_daemon_method: function() {
        this.state='select_daemon_method';
    },
    accept_agreement: function() {
        localStorage.setItem('agreement_accepted', 1);
        if (this.$store.state.is_daemon_auto_started)
        {
            this.remember=true;
            this.auto_login=true;
            this.connect();
        }
        else
        {
            this.state='select_network';
        }
    },
    on_network_selected: function(net) {
        this.network = net.name;
        this.port    = net.port;
        localStorage.setItem('network', net.name);
        ipcRenderer.invoke('save-network', net.name);
        this.state = isWeb ? 'setup' : 'select_daemon_method';
    },
    startSidebarPolling: function() {
        // connect() can run more than once, so drop any loops from an earlier run.
        (this._sidebarPolls || []).forEach((poll) => { poll.active = false; clearTimeout(poll.timer); });
        this._sidebarPolls = [];
        // Chained via setTimeout (not setInterval) so a slow/stuck naviod call
        // never causes the next tick to pile another request on top of it.
        const startPoll = (fn, intervalMs, immediate) => {
            const poll = { active: true, timer: undefined };
            const run = () => {
                Promise.resolve(fn()).finally(() => {
                    if (poll.active) poll.timer = setTimeout(run, intervalMs);
                });
            };
            this._sidebarPolls.push(poll);
            if (immediate) run();
            else poll.timer = setTimeout(run, intervalMs);
        };
        startPoll(this.getBlockChainInfo, 3000, true);
        startPoll(this.getNetworkInfo, 15000, true);
        // Mempool size only needs to be roughly fresh for the sidebar label.
        startPoll(this.getRawMempool, 5000, false);
        // ~120s average block time — 20s gives 6 checks/block without hammering the node.
        startPoll(this.getBestBlockTime, 20000, false);
    },
    getBlockChainInfo: function() {
        const batch = [{ method: "getblockchaininfo" }];
        let vm=this;
        return this.client.command(batch).then((r) => 
        {
            vm.chain=r[0].chain;
            vm.blocks=r[0].blocks;
            vm.headers=r[0].headers;
            vm.difficulty=r[0].difficulty;
            if (!vm.$store.state.active_wallet)
            {
                console.log("Listing wallets...");
                return this.client.command([{ method: "listwallets" }]).then((r) => 
                {
                    console.log(r);
                    console.log("Loaded wallets : " + r.length);
                    if (r.length==1)
                    {
                        console.log("1 Wallet loaded, activating wallet '" + r[0][0] + "'");
                        vm.client.wallet=r[0][0];
                        vm.$store.commit('set_active_wallet',r[0][0]);
                    }
                });
            }
            //console.log(r);
        }).catch((r) =>
        {
            console.log(r);
        });
    },
    getNetworkInfo: function() {
        const batch = [{ method: "getnetworkinfo" }];
        let vm=this;
        return this.client.command(batch).then((r) =>
        {
            vm.networkinfo=r[0];
            //console.log(r);
        }).catch((r) =>
        {
            console.log(r);
        });
    },
    getBestBlockTime: function() {
        // Skip while syncing: the tip is moving too fast for this to be meaningful,
        // and it's an unnecessary RPC round-trip on a daemon that's already busy.
        if (this.blocks != this.headers) return;
        let vm=this;
        return this.client.command([{ method: "getbestblockhash" }]).then((r) =>
        {
            const hash = r[0];
            if (!hash) return null;
            return vm.client.command([{ method: "getblock", parameters: [hash] }]);
        }).then((r) =>
        {
            if (r && r[0]) vm.lastBlockTime = r[0].time;
        }).catch((r) =>
        {
            console.log(r);
        });
    },
    format_time_ago: function(unixTime) {
        if (!unixTime) return '';
        const seconds = Math.max(0, Math.floor(Date.now() / 1000) - unixTime);
        if (seconds < 60) return seconds + 's ago';
        const minutes = Math.floor(seconds / 60);
        if (minutes < 60) return minutes + 'm ago';
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return hours + 'h ' + (minutes % 60) + 'm ago';
        const days = Math.floor(hours / 24);
        return days + 'd ' + (hours % 24) + 'h ago';
    },
    getRawMempool: function() {
        // Skip while syncing: mempool is irrelevant during IBD and this is an
        // unnecessary RPC call on a daemon that's already busy catching up.
        if (this.blocks != this.headers) return;
        const batch = [{ method: "getrawmempool" }];
        let vm=this;
        return this.client.command(batch).then((r) =>
        {
            vm.mempoolTxids = Array.isArray(r[0]) ? r[0] : [];
        }).catch((r) =>
        {
            console.log(r);
        });
    },
    show_mempool: function() {
        if (!this.mempoolTxids.length) return;
        const rows = this.mempoolTxids.map((txid) =>
            '<div style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.08);font-family:monospace;font-size:12px;word-break:break-all;">' + txid + '</div>'
        ).join('');
        Swal.fire({
            theme: 'dark',
            title: 'Mempool (' + this.mempoolTxids.length + ' tx)',
            html: '<div style="text-align:left;max-height:55vh;overflow-y:auto;border:1px solid rgba(255,255,255,0.08);border-radius:8px;">' + rows + '</div>',
            width: 640,
            confirmButtonText: 'Close',
        });
    },
    format_difficulty: function(difficulty) {
        const n = Number(difficulty);
        if (!isFinite(n)) return '0';
        if (n >= 1e9) return (n / 1e9).toFixed(2) + 'G';
        if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
        if (n >= 1e3) return (n / 1e3).toFixed(2) + 'K';
        return n.toFixed(2);
    },
    formatSubversion: function(subversion) {
        if (!subversion) return '';
        const match = subversion.match(/:v?([\d.]+)/i);
        return match ? `Navio Core v${match[1]}` : subversion;
    },
    parseVersionArray: function(str) {
        if (!str) return null;
        const match = str.match(/(\d+(?:\.\d+)+)/);
        if (!match) return null;
        return match[1].split('.').map(Number);
    },
    isLatestVersion: function() {
        if (!this.latestRelease || !this.networkinfo.subversion) return false;
        const current = this.parseVersionArray(this.networkinfo.subversion);
        const latest = this.parseVersionArray(this.latestRelease.tag);
        if (!current || !latest) return false;
        const len = Math.max(current.length, latest.length);
        for (let i = 0; i < len; i++) {
            if ((current[i] || 0) !== (latest[i] || 0)) return false;
        }
        return true;
    },
    stop_staking : function()
    {
        if (this.state !== 'ready') return;
        let vm=this;
        if (vm.$store.state.active_wallet)
        {
            console.log("Stopping staking process...");
            ipcRenderer.invoke('stop-staker', vm.$store.state.staker_pid);
        }
        else
        {
            Swal.fire({
                theme:'dark',
                title: 'Staking',
                text: "Staking not started.",
                icon: 'info',
                confirmButtonText: 'OK'
            })
        }
    },
    stop_daemon:function()
    {
        this.client.command([{ method: "stop", parameters: [] }]).then((r) =>
        {
            console.log(r);
            if (r[0].code)
            {
              Toast.fire({
                theme:'dark',
                icon: 'info',
                title: r[0].message,
            });
          }
          else
          {
              Toast.fire({
                theme:'dark',
                icon: 'success',
                title: r,
            });
          }
      }).catch((err) => {
          console.log('stop RPC error (daemon likely already tearing down):', err);
      });
    },
    format_listing_date: function(bin) {
        if (bin && bin.date) {
            try {
                const d = new Date(bin.date);
                if (!isNaN(d.getTime())) {
                    return d.toLocaleString(undefined, {
                        year: 'numeric', month: 'short', day: '2-digit',
                        hour: '2-digit', minute: '2-digit'
                    });
                }
            } catch (e) {}
        }
        return (bin && bin.dateRaw) || '—';
    },
    format_release_notes: function(notes) {
        if (!notes) return '<p style="opacity:0.6;margin:0;">No release notes available.</p>';
        const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const inline = (s) => escapeHtml(s)
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener" style="color:#a78bfa;text-decoration:underline;">$1</a>');

        const lines = notes.replace(/\r\n/g, '\n').split('\n');
        let html = '';
        let inList = false;
        for (const raw of lines) {
            const line = raw.trim();
            const bullet = line.match(/^[*-]\s+(.*)$/);
            const heading = line.match(/^(#{1,6})\s+(.*)$/);
            if (bullet) {
                if (!inList) { html += '<ul style="margin:0.3em 0;padding-left:1.2em;">'; inList = true; }
                html += '<li style="margin:0.15em 0;">' + inline(bullet[1]) + '</li>';
                continue;
            }
            if (inList) { html += '</ul>'; inList = false; }
            if (!line) continue;
            html += heading
                ? '<h4 style="margin:0.6em 0 0.3em;font-weight:600;">' + inline(heading[2]) + '</h4>'
                : '<p style="margin:0.3em 0;">' + inline(line) + '</p>';
        }
        if (inList) html += '</ul>';
        return '<div style="text-align:left;max-height:55vh;overflow-y:auto;padding-right:4px;">' + html + '</div>';
    },
    show_release_notes: function(bin, options) {
        const allowUpdate = !!(options && options.allowUpdate);
        const upToDate = !!(options && options.upToDate);
        const subtitle = upToDate
            ? `<p style="margin:0 0 14px;color:#34d399;font-size:13px;font-weight:600;">You are using the latest version of Navio Core</p>`
            : allowUpdate
                ? `<p style="margin:0 0 14px;color:#a78bfa;font-size:13px;font-weight:600;">Version ${bin.tag || ''}</p>`
                : '';
        const title = upToDate
            ? "You're up to date"
            : allowUpdate
                ? 'New Navio Core update available'
                : (bin.tag || 'Release notes');
        Swal.fire({
            theme: 'dark',
            title,
            html: subtitle + this.format_release_notes(bin.notes),
            width: 640,
            showCancelButton: allowUpdate,
            confirmButtonText: allowUpdate ? 'Download and Update' : 'Close',
            cancelButtonText: 'Close',
            reverseButtons: true,
        }).then((result) => {
            if (allowUpdate && result.isConfirmed) {
                this.startBinaryUpdate(bin);
            }
        });
    },
    startBinaryUpdate: function(bin) {
        if (!bin || !bin.url) return;
        if (!this.$store.state.is_daemon_auto_started) {
            // Only the app's own locally-managed daemon can be safely stopped and
            // have its binaries swapped — a manually-connected node's files (and
            // process lifecycle) aren't ours to touch.
            Toast.fire({ theme:'dark', icon:'info', title: 'Automatic updates are only available when Navio X started the daemon locally.' });
            return;
        }
        this.isUpdatingBinary = true;
        this.updateStep = 'downloading';
        this.updateError = null;
        this.updateTargetTag = bin.tag || '';
        this.updateProgress = 0;
        this.state = 'update_daemon';
        ipcRenderer.invoke('update-binary', { url: bin.url, name: bin.name, tag: bin.tag }).then((result) => {
            if (result && result.stakerWasStopped) {
                this.$store.commit('set_staker_pid', undefined);
                this.$store.commit('set_staking_active', false);
                Toast.fire({ theme:'dark', icon:'info', title: 'Staking was stopped for the update — restart it from the Staking page when ready.' });
            }
            if (!result || !result.success) {
                this.updateStep = 'error';
                this.updateError = (result && result.error) || 'Update failed.';
                // If the daemon was already stopped by the time this failed, main
                // will still attempt a restart (old or new binary) and send
                // 'is-daemon-started' later — keep isUpdatingBinary true so that
                // event is intercepted instead of falling through to the normal
                // login/connect flow. Otherwise no such event is coming.
                if (!result || !result.daemonWasStopped) {
                    this.isUpdatingBinary = false;
                }
            }
        }).catch((err) => {
            this.updateStep = 'error';
            this.updateError = err.message;
            this.isUpdatingBinary = false;
        });
    },
    // The daemon reporting "started" only means the RPC server came up — it does
    // not guarantee the binary that's actually running is the one we just
    // installed (e.g. a Windows file-lock could have caused a silent swap
    // failure, or the daemon's stdout could have raced with an old lingering
    // process). Confirm via getnetworkinfo's subversion before declaring success.
    verifyUpdatedDaemonVersion: function(targetTag, attempt) {
        this.client.command([{ method: 'getnetworkinfo' }]).then((r) => {
            const info = r && r[0];
            if (info) this.networkinfo = info;
            const expected = this.parseVersionArray(targetTag);
            const actual = this.parseVersionArray(info && info.subversion);
            const matches = !!expected && !!actual && expected.length === actual.length && expected.every((n, i) => n === actual[i]);
            if (matches) {
                Toast.fire({ theme:'dark', icon:'success', title: 'Navio Core updated and restarted' });
                this.state = 'ready';
            } else if (attempt < 4) {
                setTimeout(() => this.verifyUpdatedDaemonVersion(targetTag, attempt + 1), 1500);
            } else {
                Toast.fire({
                    theme:'dark',
                    icon:'warning',
                    title: `Restarted, but the daemon still reports ${this.formatSubversion(info && info.subversion)} instead of ${targetTag}. Please fully quit Navio X (check for a lingering naviod process) and reopen it.`
                });
                this.state = 'ready';
            }
        }).catch(() => {
            if (attempt < 4) {
                setTimeout(() => this.verifyUpdatedDaemonVersion(targetTag, attempt + 1), 1500);
            } else {
                this.state = 'ready';
            }
        });
    },
    select_binary: function(bin) {
        if (!bin || !bin.url) return;
        localStorage.removeItem('connection_method');
        ipcRenderer.invoke('download-binary', { url: bin.url, name: bin.name }).then((extractPath) => {
            if (!extractPath) {
                this.is_downloading = false;
                return;
            }
            const bar = document.getElementById('progress-bar');
            const txt = document.getElementById('progress-text');
            if (bar) bar.style.width = '100%';
            if (txt) txt.textContent = '100%';
            Toast.fire({ theme:'dark', icon:'success', title: 'Binaries ready' });
            ipcRenderer.invoke('start-daemon').catch((err) => alert('Error: ' + err.message));
        }).catch((err) => {
            this.is_downloading = false;
            alert('Error: ' + err.message);
        });
    },
    downloadBinaries: function() {
        localStorage.removeItem('connection_method');
        this.is_fetching_releases = true;
        ipcRenderer.invoke('check-binary-exists').then((exists) => {
            this.is_fetching_releases = false;
            if (exists) {
                Swal.fire({
                    theme: 'dark',
                    title: 'Binaries already exist',
                    text: 'Binary files already exist on disk. If you want to re-download or update the binaries, click Continue.',
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonText: 'Continue',
                    cancelButtonText: 'Cancel',
                }).then((result) => {
                    if (result.isConfirmed) {
                        this.fetchLatestBinaries();
                    }
                });
                return;
            }
            this.fetchLatestBinaries();
        }).catch((err) => {
            this.is_fetching_releases = false;
            alert('Error: ' + err.message);
        });
 },
 fetchLatestBinaries: function() {
    this.is_fetching_releases = true;
    ipcRenderer.invoke('download-latest').then((extractPath) => {
        this.is_fetching_releases = false;
        if (!extractPath)
        {
            this.is_downloading=false;
            return;
        }
        document.getElementById('progress-bar').style.width = '100%';
        document.getElementById('progress-text').textContent = '100%';
        console.log("Binaries extracted to : " + extractPath);
        Toast.fire({
            theme:'dark',
            icon: 'success',
            title: "Binaries ready",
        });
        ipcRenderer.invoke('start-daemon').then((data) =>
        {
         console.log("start-daemon"+data);
     }).catch((err) => {
        alert('Error: ' + err.message);
    });
 }).catch((err) => {
    this.is_fetching_releases = false;
    alert('Error: ' + err.message);
});
 },
 startWithCurrentBinaries: function() {
    localStorage.removeItem('connection_method');
    this.is_starting_daemon = true;
    ipcRenderer.invoke('start-daemon').then((data) => {
        console.log("start-daemon (current binary): " + data);
    }).catch((err) => {
        alert('Error: ' + err.message);
    }).finally(() => {
        this.is_starting_daemon = false;
    });
 },
 connect: function(isManual) {
    let vm=this;
    if(this.username&&this.password)
    {
        this.app.appContext.app.config.globalProperties.client=trackClient(new Client(
        {
            host:this.host,
            port: this.port,
            username:this.username,
            password:this.password,
            wallet: this.$store.state.active_wallet || undefined,
        }));
        const _navioWalletMethods = [
            'sendtoblsctaddress', 'getwalletinfo', 'walletpassphrase', 'walletlock',
            'stakelock', 'stakeunlock', 'abortrescan', 'getblsctseed', 'getblsctauditkey',
            'dumpmnemonic', 'liststakedcommitments', 'listtransactions', 'getbalances',
            'listwallets',
        ];
        // createwallet/loadwallet/unloadwallet are deliberately excluded above: they
        // take an explicit wallet_name parameter and must stay on the non-wallet-scoped
        // endpoint. Forcing multiwallet on them routes the call to /wallet/<current>,
        // and bitcoind then rejects it whenever wallet_name differs from that wallet
        // (e.g. unloading/loading any wallet other than the currently active one).
        _navioWalletMethods.forEach(method => {
            if (!this.client.methods[method]) {
                this.client.methods[method] = { features: { multiwallet: { supported: true } } };
            }
        });
        // rescanblockchain has no wallet_name parameter — it must be wallet-scoped —
        // but the bitcoin-core npm package's method table omits multiwallet for it
        // (unlike every other wallet-scoped RPC), so patch just this one explicitly.
        if (!this.client.methods.rescanblockchain || !this.client.methods.rescanblockchain.features || !this.client.methods.rescanblockchain.features.multiwallet || !this.client.methods.rescanblockchain.features.multiwallet.supported) {
            this.client.methods.rescanblockchain = {
                ...this.client.methods.rescanblockchain,
                features: { ...(this.client.methods.rescanblockchain && this.client.methods.rescanblockchain.features), multiwallet: { supported: true } }
            };
        }
        console.log(this.client);
        this.client.command([{ method: "getblockchaininfo" }]).then((r) =>
        {
            if (this.remember || this.auto_login)
            {
                localStorage.setItem('host', this.host);
                localStorage.setItem('port', this.port);
                localStorage.setItem('network', this.network);
                localStorage.setItem('username', this.username);
                localStorage.setItem('password', this.password);
            }
            else
            {
                localStorage.removeItem('host');
                localStorage.removeItem('port');
                localStorage.removeItem('network');
                localStorage.removeItem('username');
                localStorage.removeItem('password');
            }
            if (this.auto_login)
            {
                localStorage.setItem('auto_login', true);
                if (isManual) localStorage.setItem('connection_method', 'manual');
            }
            else
            {
                localStorage.removeItem('auto_login');
                localStorage.removeItem('connection_method');
            }
            console.log(r);
            if (this.auto_login)
            {
                this.state="ready";
            }
            else
            {
                if (localStorage.getItem("agreement_accepted"))
                {
                    this.state='ready';
                }
                else
                {
                    this.state="welcome";
                }
            }
            this.$router.push({ path: '/home' })
            let vm=this;
            vm.$store.commit('set_network',vm.network);
            vm.$store.commit('set_rpcuser',vm.username);
            vm.$store.commit('set_rpcpassword',vm.password);
            vm.startSidebarPolling();
        }).catch((r) =>
        {
            this.state='connection_error';
            Swal.fire({
                theme:'dark',
                title: 'Connection Error',
                text: r.message,
                icon: 'error',
                confirmButtonText: 'OK'
            })
        });
    }
}
},
mounted()
{
    console.log("App mounted");
    this.app=getCurrentInstance();
    this.$store.commit('set_auto_start_staking', localStorage.getItem('auto_start_staking') === '1');
    ipcRenderer.invoke('get-bin-dir').then((dir) => { if (dir) this.binDir = dir; });
    ipcRenderer.invoke('check-binary-exists').then((exists) => { this.binaryExists = !!exists; });
    ipcRenderer.invoke('get-setup-complete').then((v) => { this.setupComplete = !!v; });
    ipcRenderer.invoke('list-binaries').then((result) => {
        if (result && result.success && Array.isArray(result.options)) {
            this.latestRelease = result.options.find((o) => o.latest) || null;
        }
    }).catch(() => {});
    window.addEventListener('focus', () => {
        if (this.state !== 'select_daemon_method') return;
        ipcRenderer.invoke('check-binary-exists').then((exists) => { this.binaryExists = !!exists; });
    });
    ipcRenderer.on('download-file', (e, fileinfo) => {
        this.fileinfo = fileinfo;
        this.is_downloading = true;
        this.state = 'download_progress';
        this.$nextTick(() => {
            const bar = document.getElementById('progress-bar');
            const txt = document.getElementById('progress-text');
            if (bar) bar.style.width = '0%';
            if (txt) txt.textContent = '0%';
        });
    });

    ipcRenderer.on('download-progress', (e, progress) => {
        console.log("Download progres:"+progress);
        const percentage = Math.floor(progress);
        document.getElementById('progress-bar').style.width = percentage + '%';
        document.getElementById('progress-text').textContent  = percentage + '%';
    });

    ipcRenderer.on('update-status', (_e, payload) => {
        this.updateStep = payload.step;
        if (payload.tag) this.updateTargetTag = payload.tag;
    });

    ipcRenderer.on('update-download-progress', (_e, progress) => {
        const percentage = Math.floor(progress);
        this.updateProgress = percentage;
        const bar = document.getElementById('update-progress-bar');
        const txt = document.getElementById('update-progress-text');
        if (bar) bar.style.width = percentage + '%';
        if (txt) txt.textContent = percentage + '%';
    });

    ipcRenderer.on('is-daemon-started', (_event, data) =>
    {
        if (this.isUpdatingBinary) {
            this.isUpdatingBinary = false;
            if (data.started) {
                if (this.updateStep === 'error') {
                    Toast.fire({ theme:'dark', icon:'warning', title: 'Update failed — reverted to the previous version, daemon is running.' });
                } else {
                    this.updateStep = 'done';
                    this.verifyUpdatedDaemonVersion(this.updateTargetTag, 0);
                }
            } else {
                this.updateStep = 'error';
                this.updateError = (this.updateError ? this.updateError + ' ' : '') + 'The daemon failed to start afterward. Please check the binary folder or restart the app.';
            }
            return;
        }
        console.log("is-daemon-started");
        console.log(data);
        this.$store.commit('set_daemon_auto_started',data.started);
        if (data.started)
        {
          ipcRenderer.invoke('set-setup-complete');
          Toast.fire({
            theme:'dark',
            icon: 'success',
            title: "Daemon successfully started"
        });
          console.log("Daemon auto started.");
          this.$store.commit('set_network',data.network);
          this.$store.commit('set_rpc_user',data.rpcuser);
          this.$store.commit('set_rpc_password',data.rpcpassword);
          this.username=data.rpcuser;
          this.password=data.rpcpassword;
          localStorage.setItem('username', data.rpcuser);
          localStorage.setItem('password', data.rpcpassword);
      }
      else
      {
        console.log("Daemon not auto started.");
    }
    if (localStorage.getItem("agreement_accepted"))
    {
        this.remember=true;
        this.host    = localStorage.getItem('host')    || 'localhost';
        this.network = localStorage.getItem('network') || 'testnet';
        this.port    = localStorage.getItem('port')    || (this.networks.find(n => n.name === this.network)?.port ?? 33677);
        this.username= localStorage.getItem('username');
        this.password= localStorage.getItem('password');
        if (localStorage.getItem("auto_login") && (localStorage.getItem("connection_method") === 'manual' || data.daemonAutoStart !== false))
        {
            this.auto_login=true;
            this.connect();
        }
        else if (!localStorage.getItem("network"))
        {
            this.state="select_network";
        }
        else
        {
            if (!data.started)
            {
                this.state = isWeb ? 'setup' : 'select_daemon_method';
            }
            else
            {
                this.connect();
            }
        }
    }
    else
    {
        this.state="welcome";
    }
    console.log(this.client);
})
    ipcRenderer.on('download-error', (event, errorMessage) => {
        this.is_downloading=false;
        this.is_fetching_releases=false;
        Swal.fire({
            theme:'dark',
            title: 'Download Error',
            text: errorMessage,
            icon: 'error',
            confirmButtonText: 'OK'
        })
    });

    ipcRenderer.on('download-select-binary', (event, payload) => {
        const { platform, arch, options } = payload || {};
        this.binarySelectionInfo = { platform: platform || '', arch: arch || '' };
        this.availableBinaries = Array.isArray(options) ? options : [];
        this.is_downloading = false;
        this.is_fetching_releases = false;
        this.state = 'select_binary';
    });
    ipcRenderer.on('stop-daemon', (_event, value) =>
    {
        console.log("stop-daemon");
        if (this.state !== 'ready') {
            ipcRenderer.invoke('force-quit');
            return;
        }
        this.stop_staking();
        this.stop_daemon();
    })
    ipcRenderer.on('request-daemon-stop-for-update', () =>
    {
        console.log("request-daemon-stop-for-update");
        this.stop_staking();
        this.stop_daemon();
    })
    ipcRenderer.on('start-staker-success', (_event, pid) =>
    {
        this.$store.commit('set_staker_wallet',this.$store.state.active_wallet);
        this.$store.commit('set_staker_pid',pid);
        this.$store.commit('set_staking_active',true);
        Toast.fire({
            theme:'dark',
            icon: 'success',
            title: "Staker successfully started for wallet '"+this.$store.state.active_wallet+"'. PID : " + pid
        });
    })
    ipcRenderer.on('stop-staker-success', (_event, pid) =>
    {
        this.$store.commit('set_staker_pid',undefined);
        this.$store.commit('set_staking_active',false);
        this.$store.commit('set_staking_auto_started',false);
        Toast.fire({
            theme:'dark',
            icon: 'success',
            title: "Staker successfully stopped for wallet '"+this.$store.state.staker_wallet + "'"
        });
    })
    ipcRenderer.on('start-staker-error', (_event, error) =>
    {
        this.$store.commit('set_staker_pid',undefined);
        this.$store.commit('set_staking_active',false);
        this.$store.commit('set_staking_auto_started',false);
        let detail=error && error.message ? error.message : 'Unknown error.';
        let code=error && (error.code !== undefined && error.code !== null) ? error.code : (error && error.signal ? error.signal : undefined);
        Swal.fire({
            theme:'dark',
            title: 'Staking Error',
            text: (code !== undefined ? "Error " + code + ": " : "") + detail,
            icon: 'error',
            confirmButtonText: 'OK'
        });
    })
}
}
</script>
<style>
/* Push SweetAlert2 toasts below the custom titlebar */
.swal2-container.swal2-top-end,
.swal2-container.swal2-top-right,
.swal2-container.swal2-top-start,
.swal2-container.swal2-top-left,
.swal2-container.swal2-top {
  top: 36px !important;
}

/* Toast theme */
.swal2-popup.swal2-toast {
  background: linear-gradient(160deg, rgba(40, 30, 78, 0.97) 0%, rgba(24, 30, 62, 0.97) 100%) !important;
  border: 1px solid rgba(255, 255, 255, 0.18) !important;
  backdrop-filter: blur(20px) !important;
  -webkit-backdrop-filter: blur(20px) !important;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.45) !important;
}

.swal2-popup.swal2-toast .swal2-title {
  color: rgba(255, 255, 255, 0.96) !important;
  font-size: 13px !important;
}

.swal2-popup.swal2-toast .swal2-timer-progress-bar {
  background: linear-gradient(90deg, #7c3aed, #3b82f6) !important;
}

/* Toast icon renkleri */
.swal2-popup.swal2-toast .swal2-icon.swal2-success .swal2-success-ring { border-color: rgba(52, 211, 153, 0.3) !important; }
.swal2-popup.swal2-toast .swal2-icon.swal2-success [class^='swal2-success-line'] { background-color: #34d399 !important; }
.swal2-popup.swal2-toast .swal2-icon.swal2-error   { border-color: rgba(248, 113, 113, 0.4) !important; color: #f87171 !important; }
.swal2-popup.swal2-toast .swal2-icon.swal2-warning { border-color: rgba(251, 191, 36,  0.4) !important; color: #fbbf24 !important; }
.swal2-popup.swal2-toast .swal2-icon.swal2-info    { border-color: rgba(96,  165, 250, 0.4) !important; color: #60a5fa !important; }

/* ── Modal (Swal.fire) theme ───────────────────────────────────── */

/* Backdrop */
.swal2-container:not(.swal2-top-end):not(.swal2-top-right):not(.swal2-top-start):not(.swal2-top-left):not(.swal2-top) {
  background: rgba(5, 3, 15, 0.72) !important;
  backdrop-filter: blur(6px) !important;
  -webkit-backdrop-filter: blur(6px) !important;
}

/* Popup box */
.swal2-popup:not(.swal2-toast) {
  background: linear-gradient(160deg, rgba(40, 30, 78, 0.98) 0%, rgba(24, 30, 62, 0.98) 100%) !important;
  border: 1px solid rgba(255, 255, 255, 0.18) !important;
  backdrop-filter: blur(24px) !important;
  -webkit-backdrop-filter: blur(24px) !important;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(139, 92, 246, 0.18) !important;
  border-radius: 16px !important;
}

/* Title */
.swal2-popup:not(.swal2-toast) .swal2-title {
  color: rgba(255, 255, 255, 0.98) !important;
  font-size: 1.15rem !important;
  font-weight: 600 !important;
}

/* Body text */
.swal2-popup:not(.swal2-toast) .swal2-html-container,
.swal2-popup:not(.swal2-toast) .swal2-content {
  color: rgba(255, 255, 255, 0.82) !important;
  font-size: 0.9rem !important;
}

/* Confirm button → violet→blue gradient */
.swal2-popup:not(.swal2-toast) .swal2-confirm {
  background: linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%) !important;
  border: none !important;
  box-shadow: 0 4px 14px rgba(124, 58, 237, 0.35) !important;
  font-weight: 600 !important;
  font-size: 0.875rem !important;
  border-radius: 8px !important;
  padding: 0.6rem 1.4rem !important;
  color: #fff !important;
  transition: opacity 0.15s ease !important;
}
.swal2-popup:not(.swal2-toast) .swal2-confirm:hover { opacity: 0.85 !important; }
.swal2-popup:not(.swal2-toast) .swal2-confirm:focus { box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.4) !important; }

/* Cancel / Deny button → glass secondary */
.swal2-popup:not(.swal2-toast) .swal2-cancel,
.swal2-popup:not(.swal2-toast) .swal2-deny {
  background: rgba(255, 255, 255, 0.14) !important;
  border: 1px solid rgba(255, 255, 255, 0.20) !important;
  color: rgba(255, 255, 255, 0.95) !important;
  font-weight: 600 !important;
  font-size: 0.875rem !important;
  border-radius: 8px !important;
  padding: 0.6rem 1.4rem !important;
  transition: background 0.15s ease !important;
}
.swal2-popup:not(.swal2-toast) .swal2-cancel:hover,
.swal2-popup:not(.swal2-toast) .swal2-deny:hover {
  background: rgba(255, 255, 255, 0.12) !important;
  color: #fff !important;
}

/* Actions area gap */
.swal2-popup:not(.swal2-toast) .swal2-actions { gap: 10px !important; }

/* Icon renkleri */
.swal2-popup:not(.swal2-toast) .swal2-icon.swal2-success { border-color: rgba(52, 211, 153, 0.35) !important; }
.swal2-popup:not(.swal2-toast) .swal2-icon.swal2-success .swal2-success-ring { border-color: rgba(52, 211, 153, 0.25) !important; }
.swal2-popup:not(.swal2-toast) .swal2-icon.swal2-success [class^='swal2-success-line'] { background: #34d399 !important; }
.swal2-popup:not(.swal2-toast) .swal2-icon.swal2-error   { border-color: rgba(248, 113, 113, 0.4) !important; color: #f87171 !important; }
.swal2-popup:not(.swal2-toast) .swal2-icon.swal2-error [class^='swal2-x-mark-line'] { background: #f87171 !important; }
.swal2-popup:not(.swal2-toast) .swal2-icon.swal2-warning { border-color: rgba(251, 191, 36, 0.4) !important; color: #fbbf24 !important; }
.swal2-popup:not(.swal2-toast) .swal2-icon.swal2-info    { border-color: rgba(96, 165, 250, 0.4) !important; color: #60a5fa !important; }
.swal2-popup:not(.swal2-toast) .swal2-icon.swal2-question { border-color: rgba(139, 92, 246, 0.4) !important; color: #a78bfa !important; }
</style>

<style scoped>

    .sidebar-glass {
      background: linear-gradient(160deg, rgba(34, 26, 68, 0.96) 0%, rgba(22, 28, 58, 0.96) 100%);
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
  }

  .nav-item {
      border: 1px solid transparent;
      transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
  }

  .nav-item-active {
      position: relative;
      background: linear-gradient(90deg, rgba(139, 92, 246, 0.18) 0%, rgba(59, 130, 246, 0.10) 100%) !important;
      border-color: rgba(139, 92, 246, 0.25) !important;
      color: #c4b5fd !important;
  }
  .nav-item-active::before {
      content: '';
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 3px;
      height: 55%;
      background: linear-gradient(to bottom, #a78bfa, #60a5fa);
      border-radius: 0 3px 3px 0;
      box-shadow: 0 0 8px rgba(139, 92, 246, 0.6);
  }

  .status-bar {
      background: rgba(22, 24, 52, 0.98);
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
      scrollbar-width: none;
  }
  .status-bar::-webkit-scrollbar { display: none; }
  .status-bar > * { flex-shrink: 0; }

  .progress-gradient {
      background: linear-gradient(90deg, #7c3aed, #3b82f6);
  }


  .loader-container {
      display: flex;
      justify-content: center;
      align-items: center;
  }

  .loader {
      width: 25px;
      height: 25px;
      border-radius: 50%;
      animation: spin 1s linear infinite;
  }

  @keyframes spin {
      0% {
        transform: rotate(0deg);
        box-shadow: 0 -1px 0 rgba(255, 255, 255, 0.4);
    }

    50% {
        transform: rotate(180deg);
        box-shadow: 0 -1px 0 rgba(255, 255, 255, 0.4);
    }

    100% {
        transform: rotate(360deg);
        box-shadow: 0 -1px 0 rgba(255, 255, 255, 0.4);
    }
}

.pl,
.pl__worm {
  animation-duration: 3s;
  animation-iteration-count: infinite;
}

.pl {
  animation-name: bump9;
  animation-timing-function: linear;
  width: 8em;
  height: 8em;
}

.pl__ring {
  stroke: hsla(var(--hue),10%,10%,0.1);
  transition: stroke 0.3s;
}

.pl__worm {
  animation-name: worm9;
  animation-timing-function: cubic-bezier(0.42,0.17,0.75,0.83);
}

/* Animations */
@keyframes bump9 {
  from,
  42%,
  46%,
  51%,
  55%,
  59%,
  63%,
  67%,
  71%,
  74%,
  78%,
  81%,
  85%,
  88%,
  92%,
  to {
    transform: translate(0,0);
}

44% {
    transform: translate(1.33%,6.75%);
}

53% {
    transform: translate(-16.67%,-0.54%);
}

61% {
    transform: translate(3.66%,-2.46%);
}

69% {
    transform: translate(-0.59%,15.27%);
}

76% {
    transform: translate(-1.92%,-4.68%);
}

83% {
    transform: translate(9.38%,0.96%);
}

90% {
    transform: translate(-4.55%,1.98%);
}
}

@keyframes worm9 {
  from {
    stroke-dashoffset: 10;
}

25% {
    stroke-dashoffset: 295;
}

to {
    stroke-dashoffset: 1165;
}
}
@font-face {
  font-family: 'Quicksand';
  font-style: normal;
  font-weight: 100;
  src: url('./assets/fonts/6xK-dSZaM9iE8KbpRA_LJ3z8mH9BOJvgkP8o58m-wi40.woff2') format('woff2');
  unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB;
}
/* latin-ext */
@font-face {
  font-family: 'Quicksand';
  font-style: normal;
  font-weight: 100;
  src: url('./assets/fonts/6xK-dSZaM9iE8KbpRA_LJ3z8mH9BOJvgkP8o58i-wi40.woff2') format('woff2');
  unicode-range: U+0100-02AF, U+0304, U+0308, U+0329, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
/* latin */
@font-face {
  font-family: 'Quicksand';
  font-style: normal;
  font-weight: 100;
  src: url('./assets/fonts/6xK-dSZaM9iE8KbpRA_LJ3z8mH9BOJvgkP8o58a-wg.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

body,p,td,tr,th,a,pre,div,span
{
    font-family:'Quicksand';
}
.brand
{
    font-family:'Quicksand';
}
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}

/* From Uiverse.io by Z4drus */ 
.container {
  --uib-size: 150px;
  --uib-speed: 2.5s;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: var(--uib-size);
  width: var(--uib-size);
}

.slice {
  position: relative;
  height: calc(var(--uib-size) / 6);
  width: 100%;
}

.slice::before,
.slice::after {
  --uib-a: calc(var(--uib-speed) / -2);
  --uib-b: calc(var(--uib-speed) / -6);
  content: "";
  position: absolute;
  top: 0;
  left: calc(50% - var(--uib-size) / 12);
  height: 100%;
  width: calc(100% / 6);
  border-radius: 50%;
  background-color: var(--uib-color);
  flex-shrink: 0;
  animation: orbit var(--uib-speed) linear infinite;
  transition: background-color 0.3s ease;
}

.slice:nth-child(1)::after {
  animation-delay: var(--uib-a);
}

.slice:nth-child(2)::before {
  animation-delay: var(--uib-b);
}

.slice:nth-child(2)::after {
  animation-delay: calc(var(--uib-a) + var(--uib-b));
}

.slice:nth-child(3)::before {
  animation-delay: calc(var(--uib-b) * 2);
}

.slice:nth-child(3)::after {
  animation-delay: calc(var(--uib-a) + var(--uib-b) * 2);
}

.slice:nth-child(4)::before {
  animation-delay: calc(var(--uib-b) * 3);
}

.slice:nth-child(4)::after {
  animation-delay: calc(var(--uib-a) + var(--uib-b) * 3);
}

.slice:nth-child(5)::before {
  animation-delay: calc(var(--uib-b) * 4);
}

.slice:nth-child(5)::after {
  animation-delay: calc(var(--uib-a) + var(--uib-b) * 4);
}

.slice:nth-child(6)::before {
  animation-delay: calc(var(--uib-b) * 5);
}

.slice:nth-child(6)::after {
  animation-delay: calc(var(--uib-a) + var(--uib-b) * 5);
}

@keyframes orbit {
  0% {
    transform: translateX(calc(var(--uib-size) * 0.25)) scale(0.73684);
    opacity: 0.65;
}

5% {
    transform: translateX(calc(var(--uib-size) * 0.235)) scale(0.684208);
    opacity: 0.58;
}

10% {
    transform: translateX(calc(var(--uib-size) * 0.182)) scale(0.631576);
    opacity: 0.51;
}

15% {
    transform: translateX(calc(var(--uib-size) * 0.129)) scale(0.578944);
    opacity: 0.44;
}

20% {
    transform: translateX(calc(var(--uib-size) * 0.076)) scale(0.526312);
    opacity: 0.37;
}

25% {
    transform: translateX(0%) scale(0.47368);
    opacity: 0.3;
}

30% {
    transform: translateX(calc(var(--uib-size) * -0.076)) scale(0.526312);
    opacity: 0.37;
}

35% {
    transform: translateX(calc(var(--uib-size) * -0.129)) scale(0.578944);
    opacity: 0.44;
}

40% {
    transform: translateX(calc(var(--uib-size) * -0.182)) scale(0.631576);
    opacity: 0.51;
}

45% {
    transform: translateX(calc(var(--uib-size) * -0.235)) scale(0.684208);
    opacity: 0.58;
}

50% {
    transform: translateX(calc(var(--uib-size) * -0.25)) scale(0.73684);
    opacity: 0.65;
}

55% {
    transform: translateX(calc(var(--uib-size) * -0.235)) scale(0.789472);
    opacity: 0.72;
}

60% {
    transform: translateX(calc(var(--uib-size) * -0.182)) scale(0.842104);
    opacity: 0.79;
}

65% {
    transform: translateX(calc(var(--uib-size) * -0.129)) scale(0.894736);
    opacity: 0.86;
}

70% {
    transform: translateX(calc(var(--uib-size) * -0.076)) scale(0.947368);
    opacity: 0.93;
}

75% {
    transform: translateX(0%) scale(1);
    opacity: 1;
}

80% {
    transform: translateX(calc(var(--uib-size) * 0.076)) scale(0.947368);
    opacity: 0.93;
}

85% {
    transform: translateX(calc(var(--uib-size) * 0.129)) scale(0.894736);
    opacity: 0.86;
}

90% {
    transform: translateX(calc(var(--uib-size) * 0.182)) scale(0.842104);
    opacity: 0.79;
}

95% {
    transform: translateX(calc(var(--uib-size) * 0.235)) scale(0.789472);
    opacity: 0.72;
}

100% {
    transform: translateX(calc(var(--uib-size) * 0.25)) scale(0.73684);
    opacity: 0.65;
}
}

.slice:nth-child(1)::before,
.slice:nth-child(1)::after {
  background-color: #334dff;
}

.slice:nth-child(2)::before,
.slice:nth-child(2)::after {
  background-color: #333eff;
}

.slice:nth-child(3)::before,
.slice:nth-child(3)::after {
  background-color: #3334ff;
}

.slice:nth-child(4)::before,
.slice:nth-child(4)::after {
  background-color: #4433ff;
}

.slice:nth-child(5)::before,
.slice:nth-child(5)::after {
  background-color: #6633ff;
}

.slice:nth-child(6)::before,
.slice:nth-child(6)::after {
  background-color: #9933ff;
}


</style>
