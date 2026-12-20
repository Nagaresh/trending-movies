import {Client,Databases, Query,ID, TablesDB} from 'appwrite';
const PROJECT_ID=import.meta.env.VITE_APPWRITE_PROJECT_ID;
const DATABASE_ID=import.meta.env.VITE_APPWRITE_DATABASE_ID;
const TABLE_ID=import.meta.env.VITE_APPWRITE_TABLE_ID;

const client=new Client()
.setEndpoint('https://sgp.cloud.appwrite.io/v1')
.setProject(PROJECT_ID)

const tablesDB=new TablesDB(client)

export const updateSearchCount=async (searchTerm,movie)=>{
//1. Use Appwrite SDK to check if the search term already exists in the database
try{
const result=await tablesDB.listRows({
    databaseId:DATABASE_ID,
    tableId:TABLE_ID,

    queries:[Query.equal('searchTerm',searchTerm)]})
    //2. If it exists, update the search count
    if(result.rows.length>0){
        const row=result.rows[0];
        await tablesDB.updateRow({
            databaseId:DATABASE_ID,
            tableId:TABLE_ID,
            rowId:row.$id,
            data:{
                count:row.count+1
            }
        })
    }
    //3. If it doesn't exist, create a new record
    else{
        const created=await tablesDB.createRow({
            databaseId:DATABASE_ID,
            tableId:TABLE_ID,
            rowId:ID.unique(),
            data:{
                searchTerm,
                count:1,
                movie_id:movie.id,
                poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            }
        });console.log('Created row:', created);
    }
}
catch(error){
    console.log(error)
}
}

export const getTrendingMovies=async()=>{
    try{
const result=await tablesDB.listRows({
    databaseId:DATABASE_ID,
    tableId:TABLE_ID,
    queries:[Query.orderDesc('count')],
    limit:10
})
return result.rows
}
    catch(e){
        console.error(e)
    }
}





