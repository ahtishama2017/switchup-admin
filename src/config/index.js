import { ApolloClient, InMemoryCache } from "@apollo/client";

const httpLink = createHttpLink({
  uri: import.meta.env.VITE_API_URL || "https://backend-underground.souqna.net/graphql",
});

const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
    },
  };
});

const client = new ApolloClient
({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

export default client;
