import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

async function fetchUser() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!res.ok) {
    throw new Error("Network response was not ok");
  }

  return res.json();
}

async function createUser(newUser) {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",
    headers: {"content-type": "application/json"},
    body: JSON.stringify(newUser),
  });

  if (!res.ok) {
    throw new Error("Network response was not ok");
  }

  return res.json();
}

const User = () => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: fetchUser,
  });


  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries(["user"]);
    },
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      {data.map((user) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
        </div>
      ))}

      <button onClick={() => mutation.mutate({ name: "New User" })}
        disabled={mutation.isPending}
        >
        Create User
      </button>

     
        {mutation.isLoading && <p>Creating user...</p>}
        {mutation.isError && <p>Error: {mutation.error.message}</p>}
        {mutation.isSuccess && <p>User created!</p>}
     
     

    </div>
  );
};
export default User;
