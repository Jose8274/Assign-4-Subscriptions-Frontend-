<template>
  <div class="app">
    <Navbar />
    <div class="List">
      <div class="row justify-content-center">
        <div class="col-md-8">
          <h3 class="text-center">Subscriptions List</h3>
          <table class="table align-middle">
            <thead>
              <tr>
                <th>Subscription</th>
                <th class="d-none d-sm-table-cell">Description</th>
                <th>Amount</th>
                <th>Frequency</th>
                <th>Start Date</th> <!-- ✅ NEW -->
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="subscription in Subscriptions" :key="subscription.key">
                <td>{{ subscription.name }}</td>
                <td class="d-none d-sm-table-cell">{{ subscription.description }}</td>
                <td>${{ subscription.amount }}</td>
                <td>{{ subscription.frequency }}</td>
                <td>{{ formatDate(subscription.startDate) }}</td> <!-- ✅ NEW -->
                <td>
                  <router-link
                    :to="{ name: 'edit', params: { id: subscription.key } }"
                    class="btn btn-primary btn-sm px-3">Edit</router-link>
                  <button
                    @click.prevent="deleteSubscription(subscription.key)"
                    class="btn btn-danger btn-sm px-3">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>

          <button class="btn btn-success" @click="createSubscription">Add New Subscription</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from './Navbar.vue'
import db from '../firebaseDb'
import { collection, onSnapshot, doc, deleteDoc, query, where } from 'firebase/firestore'
const subsCollectionRef = collection(db, 'subscriptions')

export default {
  name: "List-vue",
  components: { Navbar },
  data() {
    return {
      Subscriptions: [],
      user: '',
    }
  },
  created() {
    this.user = JSON.parse(localStorage.getItem("log_user"));
    const q = query(subsCollectionRef, where("username", "==", this.user));
    onSnapshot(q, (snapshot) => {
      this.Subscriptions = []
      snapshot.forEach((d) => {
        const data = d.data()
        if (data.name) {
          this.Subscriptions.push({
            key: d.id,
            name: data.name,
            description: data.description,
            amount: data.amount,
            frequency: data.frequency,
            startDate: data.startDate || '', // ✅ carry over in list
            username: data.username
          })
        }
      })
    })
  },
  methods: {
    deleteSubscription(id) {
      if (window.confirm('Do you really want to delete?')) {
        deleteDoc(doc(subsCollectionRef, id))
          .catch((error) => { console.error(error) })
      }
    },
    createSubscription() { this.$router.push('/create') },
    formatDate(iso) {
      if (!iso) return '-';
      // Expecting YYYY-MM-DD from <input type="date">; still safe-format in UI:
      try { return new Date(iso).toLocaleDateString() } catch { return iso }
    }
  }
}
</script>

<style lang="scss">
.table thead { background-color: #42B883; color: #2C3D4E; }
.table td, .table th { padding: 12px 15px; border-bottom: 1px solid #ddd; text-align: center; }
.btn { padding: 2px 5px; margin: 2px; }
</style>
