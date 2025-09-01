import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";

export const authOptions = {
    providers:[
        GithubProvider({
            clientId: 'Ov23li4D9rktQ3h1rxjw',
            clientSecret: 'f9f716a15b3eb4a30740407e072e3f44e99865c8',
        }),
    ],
}
export default NextAuth(authOptions);