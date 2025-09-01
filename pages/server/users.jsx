// import { useEffect, useState } from "react";
// import { getServerSideProps } from "next/dist/build/templates/pages";
import Link from "next/link";
import useSWR from "swr";

const UserPage = (props) => {
  console.log("Props", props);
  //   const fetcher = (...args) => fetch(...args).then((res) => res.json());
  //   const { data, error } = useSWR("https://dummyjson.com/users", fetcher);
  //   console.log("Data", data);
  //   if (error) {
  //     return <h1>Error Happened!</h1>;
  //   }
  //   if (!data) return <h1>Loading....</h1>;
  //   const [users, setUsers] = useState([]);
  //   console.log("USers>>>", users);
  //   useEffect(() => {
  //     async function fetchUsers() {
  //       const data = await fetch("https://dummyjson.com/users");
  //       setUsers(await data.json());
  //     }
  //     fetchUsers();
  //   }, []);
  return (
    <>
      {" "}
      <h1>user</h1>
      {props.data.users &&
        props.data.users.map((user) => (
          <Link href={`/users/${user.id}`} key={user.id}>
            <div>{user.firstName}</div>
          </Link>
        ))}
      {/* {users &&
        users.users &&
        users.users.map((user) => (
          <Link href={`/users/${user.id}`} key={user.id}>
            <div>{user.firstName}</div>
          </Link>
        ))} */}
    </>
  );
};
export const getServerSideProps = async () => {
  const data = await (await fetch("https://dummyjson.com/users")).json();
  return {
    props: {
      data,
    },
  };
};
export default UserPage;
