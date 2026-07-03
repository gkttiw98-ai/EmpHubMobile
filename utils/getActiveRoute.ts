export const getActiveRouteName = (state) => {
  let route = state.routes[state.index];

  while (route?.state) {
    route = route.state.routes[route.state.index];
  }

  return route?.name;
};
