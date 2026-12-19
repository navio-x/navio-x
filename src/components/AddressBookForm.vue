<template>
  <transition name="fade" appear>
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <form @submit.prevent="submit" role="dialog" aria-modal="true" :aria-label="title"
        class="relative text-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl border border-white/[0.18]"
        style="background: linear-gradient(160deg, rgba(40,30,78,0.98) 0%, rgba(24,30,62,0.98) 100%); backdrop-filter: blur(24px);">

        <h2 class="text-lg font-semibold">{{ title }}</h2>
        <p v-if="description" class="text-sm text-white/60 mt-1">{{ description }}</p>

        <div class="mt-5 mb-4">
          <label for="address-book-label" class="block mb-1.5 text-xs font-semibold uppercase tracking-widest text-white/70">Label</label>
          <input id="address-book-label" ref="labelInput" v-model="label" type="text" maxlength="60" autocomplete="off"
            placeholder="e.g. Exchange, Alice..." class="w-full rounded-xl text-sm px-3 py-2.5 glass-input">
        </div>

        <div class="mb-4">
          <label for="address-book-address" class="block mb-1.5 text-xs font-semibold uppercase tracking-widest text-white/70">Address</label>
          <p v-if="addressLocked" class="text-sm font-mono break-all rounded-xl px-3 py-2.5 border border-white/[0.16] text-white/80">{{ address }}</p>
          <textarea v-else id="address-book-address" v-model="address" rows="4" placeholder="Enter NAV address..."
            class="w-full rounded-xl text-sm font-mono resize-none px-3 py-2.5 leading-relaxed glass-input"></textarea>
        </div>

        <p v-if="error" role="alert" class="mb-4 text-xs text-red-400">{{ error }}</p>

        <div class="flex gap-3">
          <button type="button" @click="$emit('close')" class="flex-1 px-4 py-2.5 rounded-xl text-sm glass-btn-secondary transition duration-200">
            {{ cancelText }}
          </button>
          <button type="submit" :disabled="!label.trim() || !address.trim() || saving"
            class="flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition duration-200 disabled:opacity-40">
            {{ saving ? 'Saving...' : 'Save' }}
          </button>
        </div>
      </form>
    </div>
  </transition>
</template>

<script>
import { saveAddress } from '../stores/addressBook.js';

export default {
  emits: ['saved', 'close'],
  props: {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    cancelText: { type: String, default: 'Cancel' },
    network: { type: String, required: true },
    entry: { type: Object, default: () => ({}) },
    // For an address that was just paid: already validated, and not editable.
    addressLocked: { type: Boolean, default: false },
  },
  data() {
    return {
      label: this.entry.label || '',
      address: this.entry.address || '',
      saving: false,
      error: '',
    };
  },
  mounted() {
    window.addEventListener('keydown', this.handleKeydown);
    this.$nextTick(() => this.$refs.labelInput?.focus());
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.handleKeydown);
  },
  methods: {
    handleKeydown(e) {
      if (e.key === 'Escape') this.$emit('close');
    },
    async submit() {
      if (this.saving) return;
      this.saving = true;
      this.error = '';
      const address = this.address.trim();
      try {
        if (!this.addressLocked && address !== this.entry.address) {
          const r = await this.client.command([{ method: 'validateaddress', parameters: [address] }]);
          // Same rule the Send page applies before sending.
          if (!r[0] || !r[0].isvalid || !r[0].isblsct) throw new Error('Invalid or non-BLSCT address.');
        }
        saveAddress(this.network, { id: this.entry.id, label: this.label, address });
        this.$emit('saved');
      } catch (err) {
        this.error = err.message || 'The address could not be saved.';
      } finally {
        this.saving = false;
      }
    },
  },
};
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: scale(0.97); }
</style>
