import Link from "next/link";

const UsersPage = (props) => {
  return (
    <div>
      <h1>UsersPage (SSG)</h1>
      {props.data.users &&
        props.data.users.map((user) => (
          <Link href={`/users/${user.id}`} key={user.id}>
            <div>{user.firstName}</div>
          </Link>
        ))}
    </div>
  );
};
export const getStaticProps = async () => {
  const data = await (await fetch("https://dummyjson.com/users")).json();
  return {
    props: {
      data,
    },
  };
};
export default UsersPage;
