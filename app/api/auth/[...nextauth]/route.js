// next-auth is not just use in the frontend files within the app directory, it uses the Next.js API backend endpoints.
// Within here, we can set up the providers such as Google Authentication
import NextAuth from "next-auth/next";
import GoogleProvider from "next-auth/providers/google";
import User from "@models/user";
import { connectToDB } from "@utils/database";

// To handle authentication, create a handler which all the NextAuth() and provide the options object
const handler = NextAuth({
  providers: [
    // Go to the google console and get the credentials, console.cloud.google.com
    // Create a new project in google console
    // Copy the cliend ID and client secret from the google project, and put in .env
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  // have to get the user to sign in first to get the session
  callbacks: {
    async session({ session }) {
      // store the user id from MongoDB to session
      await connectToDB();
      // store the user id from MongoDB to session
      const sessionUser = await User.findOne({ email: session.user.email });
      if (sessionUser) {
        session.user.id = sessionUser._id.toString();
      }

      return session;
    },
    async signIn({ account, profile, user, credentials }) {
      try {
        await connectToDB();

        // check if user already exists
        const userExists = await User.findOne({ email: profile.email });

        // if not, create a new document and save user in MongoDB
        if (!userExists) {
          await User.create({
            email: profile.email,
            username: profile.name.replace(/\s/g, "").toLowerCase(),
            image: profile.picture,
          });
        }

        return true
      } catch (error) {
        console.log("Error checking if user exists: ", error.message);
        return false
      }
    },
  }
})

// This is not something we usually do, usually we are going to do everything as either a GET or POST, but for next authentication this is how we have to do it and how it's explained in the offcial doc.
export { handler as GET, handler as POST };
