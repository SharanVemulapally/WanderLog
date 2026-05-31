export async function loginUser({ email, password }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (
        email === 'eve.holt@reqres.in' &&
        password.length > 0
      ) {
        resolve({
          token: 'wanderlog-demo-token',
          id: 1
        })
      } else {
        reject(new Error('Invalid credentials'))
      }
    }, 1000)
  })
}

export async function registerUser({ email, password }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email && password) {
        resolve({
          token: 'wanderlog-demo-token',
          id: 1
        })
      } else {
        reject(new Error('Registration failed'))
      }
    }, 1000)
  })
}