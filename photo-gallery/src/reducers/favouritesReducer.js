const favouritesReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_FAVOURITE': {
      const isAlreadyFavourited = state.includes(action.id)
      if (isAlreadyFavourited) {
        return state.filter(id => id !== action.id)
      } else {
        return [...state, action.id]
      }
    }
    default:
      return state
  }
}

export default favouritesReducer