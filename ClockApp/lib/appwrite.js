import {Account , Avatars, Client, ID , Databases} from 'react-native-appwrite';

export const config = {
    endpoint: 'https://cloud.appwrite.io/v1', // Ensure this is correct
    platform: 'com.aakash.clock',
    projectId: '66d1ee580027d95a6d8e',
    databaseId: '66d1f01a002a5ce9b6f3',
    userCollectionId: '66d1f0470037bee53600',
    storageId: '66d202d70025ba833804'
}

// Initialize your React Native SDK
const client = new Client();
client
    .setEndpoint(config.endpoint) // Your Appwrite Endpoint
    .setProject(config.projectId) // Your project ID
    .setPlatform(config.platform) // Your application ID or bundle ID
;



const account = new Account(client);
const avatars = new Avatars(client);
const databases = new Databases(client);

export const createUser = async (email , password , username) => {
    try {
        const newAccount = await account.create(
            ID.unique(),
            email,
            password,
            username

        )

        if(!newAccount) throw Error;

        const avatarUrl = avatars.getInitials(username)

        await signIn(email,password)

        const newUser = await databases.createDocument(

            config.databaseId,
            config.userCollectionId,
            ID.unique(),
            {
                accountId: newAccount.$id,
                email,
                username,
                avatar: avatarUrl

            }
            

        )

        return newUser;

    } catch (error){
        console.log(error);
        throw new Error(error);
    }
    
}

export const signIn = async (email,password) => {
    try{
        const session = await account.createEmailPasswordSession(email,password)

        return session;

    } catch(error){
        throw new Error(error);
    }
    
}

export const getCurrentUser = async () => {
    try{
        const currentAccount = await account.get();

        if(!currentAccount) throw Error;

        const currentUser = await databases.listDocuments(
            config.databaseId,
            config.userCollectionId,
            [Query.equal('accountId',currentAccount.$id)]
        )

        if(!currentUser) throw Error;

        return currentUser.documents[0]
    } catch(error) {
console.log(error);
}
}

