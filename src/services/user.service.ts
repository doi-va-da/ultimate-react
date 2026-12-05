export const getUsers = () => {
  return fetch('/api/users')
}

export const getUser = (userId: string) => {
  return fetch(`/api/user/${userId}`)
}