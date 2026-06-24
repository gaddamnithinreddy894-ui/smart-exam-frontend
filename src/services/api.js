import axios from "axios"

const API = axios.create({

  baseURL: "http://127.0.0.1:8000"

})


// ==========================
// REGISTER
// ==========================

export const registerUser = async (userData) => {

  return await API.post(

    "/auth/register",

    null,

    {

      params: userData

    }

  )
}


// ==========================
// LOGIN
// ==========================

export const loginUser = async (userData) => {

  return await API.post(

    "/auth/login",

    null,

    {

      params: userData

    }

  )
}


// ==========================
// ADD ROOM
// ==========================

export const addRoom = async (roomData) => {

  return await API.post(

    "/rooms/add",

    null,

    {

      params: roomData

    }

  )
}


// ==========================
// GET ROOMS
// ==========================

export const getRooms = async () => {

  return await API.get(

    "/rooms/"

  )
}


// ==========================
// DELETE ROOM
// ==========================

export const deleteRoom = async (id) => {

  return await API.delete(

    `/rooms/${id}`

  )
}
export const getActivity = async (email) => {
  return await API.get(`/activity/${email}`)
}