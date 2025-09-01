// const UserPage = (props) => {
//   console.log(props.data);
//   return (
//     <div>
//       <h1>Profile page of {props.data.firstName}</h1>
//     </div>
//   );
// };
// export const getStaticPaths = async () => {
//   return {
//     paths: allUserIds.map((userId) => ({
//       params: {
//         id: `${userId},
//       },
//     })),
//     fallback: false,
//   };
// };

// export const getStaticProps = async (context) => {
//   const id = context.params.id;
//   const data = await (await fetch(`https://dummyjson.com/users/${id}`)).json();
//   const allUserIds = data.users.map((user) => user.id);
//   console.log("allUserIds", allUserIds);
//   return {
//     props: {
//       data,
//     },
//   };
// };
// export default UserPage;

// pages/users/[id].js
import styles from '../../styles/User.module.css'
const UserPage = (props) => {
  console.log(props.data);
  return (
    <div className={styles["text-yellow"]}>
      <h1 className='text-red'>Profile page of {props.data.firstName}</h1>
    </div>
  );
};

export const getStaticPaths = async () => {
  // Fetch all users to get their IDs
  const res = await fetch("https://dummyjson.com/users");
  const data = await res.json();

  const allUserIds = data.users.map((user) => user.id);

  return {
    paths: allUserIds.map((userId) => ({
      params: {
        id: userId.toString(), // must be a string
      },
    })),
    fallback: false,
  };
};

export const getStaticProps = async (context) => {
  const id = context.params.id;
  const res = await fetch(`https://dummyjson.com/users/${id}`);
  const data = await res.json();

  return {
    props: {
      data,
    },
  };
};

export default UserPage;

