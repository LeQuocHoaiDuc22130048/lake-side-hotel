import React, { useEffect, useState } from 'react'
import { getRoomTypes } from '../utils/ApiFunctions'

const RoomTypeSelector = ({handleRoomInputChange, newRoom}) => {
  const [roomTypes, setRoomTypes] = useState([""])
  const [showRoomTypeInput, setShowRoomTypeInput] = useState(false)
  const [newRoomTypes, setNewRoomTypes] = useState("")

  useEffect(() => {
    getRoomTypes().then((data) => {
      setRoomTypes(data)
    })
  }, [])

  const handleNewRoomTypeInputChange = (e) => {
    setNewRoomTypes(e.target.value)
  }

  const handleAddNewRoomType = () => {
    if (newRoomTypes !== "") {
      setRoomTypes([...roomTypes, newRoomTypes])
      setNewRoomTypes("")
      setShowRoomTypeInput(false)
    }
  }
  return (
    <>
      {roomTypes.length > 0 && (
        <div>
          <select
          id='roomType'
          name='roomType'
          className='form-select'
          value={newRoom.roomType}
          onChange={(e) => {
            if(e.target.value === "Add New") {
              setShowRoomTypeInput(true)
            }else {
              handleRoomInputChange(e)
            }
          }}>
            <option value={""}>select a room type</option>
            <option value={"Add New"}>Add New</option>
            {roomTypes.map((type, index) => (
              <option key={index} value={type}>
                {type}
              </option>
            ))}
          </select>
          {showRoomTypeInput && (
            <div className='input-group mt-2'>
              <input
              className='form-control'
              type='text'
              placeholder='Enter new room type'
              onChange={handleNewRoomTypeInputChange}
              />
              <button className='btn btn-hotel' type='button' onClick={handleAddNewRoomType}>Add</button>
            </div>
          )}
        </div>
      )}
    </>
  )
}

export default RoomTypeSelector