
export const STUDENT_ACTIONS = {
  ADD_STUDENT: "ADD_STUDENT",
  DELETE_STUDENT: "DELETE_STUDENT",
  UPDATE_STUDENT: "UPDATE_STUDENT",
};

export function studentReducer(state, action) {
  switch (action.type) {
    case STUDENT_ACTIONS.ADD_STUDENT:
      return [...state, action.payload];

    case STUDENT_ACTIONS.DELETE_STUDENT:
      return state.filter((student) => student.id !== action.payload);

    case STUDENT_ACTIONS.UPDATE_STUDENT:
      return state.map((student) =>
        student.id === action.payload.id ? action.payload : student,
      );

    default:
      return state;
  }
}
