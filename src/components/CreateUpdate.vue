<template>
  <div class="app">
    <Navbar />
    <div class="row justify-content-center">
      <div class="col-md-5">
        <div v-if="!isUpdate"><h3 class="text-center">Add Subscription</h3></div>
        <div v-else><h3 class="text-center">Edit Subscription</h3></div>

        <form @submit.prevent="onFormSubmit">
          <!-- Name -->
          <div class="form-group">
            <label>Name</label>
            <input type="text" class="form-control" v-model="subscription.name" required>
          </div>

          <!-- Description -->
          <div class="form-group">
            <label>Description</label>
            <input type="text" class="form-control" v-model="subscription.description" required>
          </div>
          <br>

          <!-- Amount -->
          <div class="form-group">
            <label>Amount</label>
            <input type="number" step="0.01" class="form-control" v-model="subscription.amount" required>
          </div>

          <!-- Frequency -->
          <div class="form-group">
            <label>Payment Frequency</label>
            <select id="frequency" class="form-control" v-model="subscription.frequency" required>
              <option value="weekly">Weekly</option>
              <option value="bimonthly">Bi-monthly</option>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="biannually">Bi-annually</option>
              <option value="annually">Annually</option>
            </select>
          </div>

          <!-- Start Date (NEW) -->
          <div class="form-group">
            <label>Start Date</label>
            <input type="date" class="form-control" v-model="subscription.startDate" required>
          </div>

          <div class="form-group mt-3 d-flex gap-2">
            <button v-if="!isUpdate" type="button" class="btn btn-primary col-4" @click="addSubscription">Save</button>
            <button v-else type="button" class="btn btn-primary col-4" @click="updateSubscription">Update</button>
            <button type="button" class="btn btn-secondary col-4" @click="cancelOperation">Cancel</button>
          </div>
        </form>

      </div>
    </div>
  </div>
</template>

<script>
import db from '../firebaseDb'
import Navbar from '../components//Navbar.vue'
import { collection, addDoc, updateDoc, doc, getDoc } from 'firebase/firestore'
const subsCollectionRef = collection(db, 'subscriptions')

export default {
  name: 'CreateUpdate',
  components: { Navbar },
  data() {
    return {
      subscription: {
        name: '',
        description: '',
        amount: '',
        frequency: '',
        startDate: ''   // ✅ NEW
      },
      isUpdate: false,
      user: ''
    }
  },
  created() {
    this.user = JSON.parse(localStorage.getItem("log_user"));
    if (this.$route.params.id) {
      this.isUpdate = true;
      this.getRecord(this.$route.params.id);
    }
  },
  methods: {
    async getRecord(id) {
      const ref = doc(subsCollectionRef, id);
      try {
        const snap = await getDoc(ref);
        const data = snap.data() || {};
        this.subscription.name = data.name || '';
        this.subscription.description = data.description || '';
        this.subscription.frequency = data.frequency || '';
        this.subscription.username = data.username || '';
        this.subscription.amount = data.amount || '';
        this.subscription.startDate = data.startDate || ''; // ✅ populate when editing
      } catch (err) {
        console.error(err);
        alert('Unable to load the record.');
      }
    },
    addSubscription() {
      if (!this.subscription.name || !this.subscription.description || !this.subscription.startDate) {
        alert('Please fill out Name, Description, and Start Date.');
        return;
      }
      this.subscription.username = this.user;
      addDoc(subsCollectionRef, this.subscription)
        .then(() => {
          // reset
          this.subscription = { name:'', description:'', amount:'', frequency:'', startDate:'', username:'' }
          this.$router.push('/subscriptionsList')
        })
        .catch((err) => {
          console.error(err);
          alert('Error saving subscription');
        });
    },
    updateSubscription() {
      if (!this.subscription.startDate) {
        alert('Please select a Start Date.');
        return;
      }
      updateDoc(doc(subsCollectionRef, this.$route.params.id), this.subscription)
        .then(() => { this.$router.push('/subscriptionsList') })
        .catch((err) => {
          console.error(err);
          alert('Error updating subscription');
        });
    },
    cancelOperation() { this.$router.push('/subscriptionsList') },
    onFormSubmit(e) { e.preventDefault() }
  }
}
</script>

<style lang="scss">
/* optional styles */
</style>
