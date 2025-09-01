import { useRouter } from "next/router";
// import { useEffect, useState } from "react";

import useSWR from "swr";

const UserInfoPage = () => {
  const router = useRouter();
  const id = router.query.id;
  const fetcher = (...args) => fetch(...args).then((res) => res.json());
  const { data, error, isLoading } = useSWR(
    `https://dummyjson.com/users/${id}`,
    fetcher
  );
  if (error) {
    return <h1>Error occured while loading data</h1>;
  }
  if (isLoading) {
    return <h1>Loading....</h1>;
  }
  //   const [userInfo, setUserInfo] = useState();
  //   const router = useRouter();
  //   console.log(userInfo);
  //   useEffect(() => {
  //     const id = router.query.id;
  //     async function getUserById(id) {
  //       const data = await fetch(`https://dummyjson.com/users/${id}`);
  //       setUserInfo(await data.json());
  //     }
  //     getUserById(id);
  //   }, [router.query.id]);
  return (
    <div>
      {data && (
        <>
          <h1>{data.firstName}</h1>
          <h1>{data.lastName}</h1>
          <h1>{data.email}</h1>
        </>
      )}
    </div>
  );
};
export default UserInfoPage;
