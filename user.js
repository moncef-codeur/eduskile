Text file: user.js
Latest content with line numbers:
1	import { defineStore } from 'pinia'
2	import { ref, computed } from 'vue'
3	import axios from 'axios'
4	
5	export const useUserStore = defineStore('user', () => {
6	  const token = ref(localStorage.getItem('access_token') || '')
7	  const profile = ref(null)
8	
9	  const isAuthenticated = computed(() => !!token.value)
10	
11	  function setToken(t) {
12	    token.value = t
13	    if (t) localStorage.setItem('access_token', t)
14	    else localStorage.removeItem('access_token')
15	    axios.defaults.headers.common['Authorization'] = t ? `Bearer ${t}` : ''
16	  }
17	
18	  async function login(email, password) {
19	    const { data } = await axios.post('/api/auth/login', { email, password })
20	    setToken(data.access_token)
21	    await fetchProfile()
22	  }
23	
24	  async function register(payload) {
25	    await axios.post('/api/auth/register', payload)
26	    await login(payload.email, payload.password)
27	  }
28	
29	  async function fetchProfile() {
30	    if (!isAuthenticated.value) return
31	    const { data } = await axios.get('/api/user/profile')
32	    profile.value = data
33	  }
34	
35	  function logout() {
36	    setToken('')
37	    profile.value = null
38	  }
39	
40	  if (token.value) {
41	    axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
42	    fetchProfile().catch(() => {})
43	  }
44	
45	  return { token, profile, isAuthenticated, setToken, login, register, fetchProfile, logout }
46	})
47	