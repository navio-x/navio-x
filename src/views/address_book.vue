<template>
  <div class="h-full bg-transparent text-white overflow-auto">
    <div class="flex items-center gap-3 px-4 pt-3 pb-3">
      <button type="button" @click="openForm({})" class="inline-flex items-center gap-1.5 py-1.5 px-3 text-sm font-semibold text-white rounded-lg focus:outline-none transition-opacity hover:opacity-85" style="background: linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%);">
        <PhPlus :size="16" weight="bold" />
        Add Address
      </button>
      <span class="text-xs text-white/50">{{ entries.length }} saved on {{ network }}</span>
    </div>

    <div class="px-4 pb-4">
      <div v-if="entries.length" class="glass-card rounded-xl divide-y divide-white/[0.08]">
        <div v-for="entry in entries" :key="entry.id" class="flex items-center gap-3 px-4 py-3">
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-white truncate">{{ entry.label }}</p>
            <p class="text-xs font-mono text-white/60 break-all">{{ entry.address }}</p>
          </div>
          <button type="button" @click="openForm(entry)" title="Edit" :aria-label="'Edit ' + entry.label"
            class="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/[0.12] transition-colors focus:outline-none">
            <PhPencilSimple :size="17" />
          </button>
          <button type="button" @click="remove(entry)" title="Delete" :aria-label="'Delete ' + entry.label"
            class="p-2 rounded-lg text-red-400/80 hover:text-red-300 hover:bg-red-500/15 transition-colors focus:outline-none">
            <PhTrash :size="17" />
          </button>
        </div>
      </div>
      <div v-else class="flex flex-col items-center justify-center py-16 px-6 text-center">
        <PhAddressBook :size="40" weight="duotone" class="text-violet-400 mb-3" />
        <p class="text-sm text-white/70">Your address book is empty.</p>
        <p class="text-xs text-white/45 mt-1">Saved addresses can be picked on the Send page.</p>
      </div>
    </div>

    <AddressBookForm v-if="editing" :title="editing.id ? 'Edit Address' : 'Add Address'"
      :network="network" :entry="editing" @saved="onSaved" @close="editing = null" />
  </div>
</template>

<script>
import Swal from 'sweetalert2';
import '@sweetalert2/theme-dark/dark.scss';
import { PhAddressBook, PhPencilSimple, PhPlus, PhTrash } from '@phosphor-icons/vue';
import AddressBookForm from '../components/AddressBookForm.vue';
import { getAddressBook, removeAddress } from '../stores/addressBook.js';

export default {
  components: { AddressBookForm, PhAddressBook, PhPencilSimple, PhPlus, PhTrash },
  data() {
    return { editing: null };
  },
  computed: {
    network() { return this.$store.state.network || 'mainnet'; },
    entries() { return getAddressBook(this.network); },
  },
  methods: {
    openForm(entry) { this.editing = entry; },
    onSaved() {
      this.editing = null;
      Swal.fire({ theme: 'dark', toast: true, position: 'top-end', icon: 'success', title: 'Address saved', showConfirmButton: false, timer: 3000 });
    },
    remove(entry) {
      Swal.fire({
        theme: 'dark',
        title: 'Delete address?',
        text: `"${entry.label}" will be removed from your address book.`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Delete',
        confirmButtonColor: '#dc2626',
      }).then((result) => {
        if (!result.isConfirmed) return;
        try {
          removeAddress(this.network, entry.id);
        } catch (err) {
          Swal.fire({ theme: 'dark', title: 'Error!', text: err.message, icon: 'error', confirmButtonText: 'OK' });
        }
      });
    },
  },
};
</script>
