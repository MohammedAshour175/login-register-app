import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Await, Link } from 'react-router-dom'

export default function Home() {
    let [postsLists, setPosts] = useState([])
    useEffect(() => {
        getAllPosts()
    }, [])
    async function getAllPosts() {
        let { data } = await axios.get('https://linked-posts.routemisr.com/posts?limit=50', {
            headers: {
                token: localStorage.getItem("token")
            }
        })
        if (data.message == "success") {
            setPosts(data.posts)

        }
        console.log(data);



    }
    return (
        <div className='w-3/4 mx-auto'>
            {postsLists.map((post) => {
                let { _id, body, image, user: { name, photo }, createdAt, comments } = post
                return <div key={_id} className='cardItem rounded-3xl my-5 pt-3 bg-white'>
                    <div className='cardBody'>
                        <div className='cardItem-Avatar'>
                            <div className="flex items-center gap-4">
                                <img className="w-10 h-10 rounded-full" src={photo} alt="" />
                                <div className="font-medium dark:text-white">
                                    <div className='text-black'>{name}</div>
                                    <div className="text-sm text-black ">{new Date(createdAt).toLocaleDateString()} {new Date(createdAt).toLocaleTimeString()}</div>
                                </div>
                            </div>
                        </div>

                        <p className='text-black my-4'>{body}</p>
                        <img src={image} className='w-full rounded-2xl' alt={body} />
                    </div>
                    <div className='cardFooter mt-4 pb-3'>
                        <div className='flex justify-between'>
                            <h2 className='text-black'> {comments.length} Comments</h2>
                            <Link to={"/postDetail/" + _id} className='text-blue-600'>see more</Link>
                        </div>


                    </div>
                    <div className='bg-gray-400 p-5 rounded-2xl my-5'>
                        <div className='cardItem-Avatar'>
                            <div className="flex items-center gap-4">
                                <img className="w-10 h-10 rounded-full" src={comments[comments.length - 1].commentCreator.photo} alt="" />
                                <div className="font-medium dark:text-white">
                                    <div className='text-black'>{comments[comments.length - 1].commentCreator.name}</div>
                                    <div className="text-sm text-black ">{new Date(comments[comments.length - 1].createdAt).toLocaleDateString()} {new Date(comments[comments.length - 1].createdAt).toLocaleTimeString()}</div>
                                </div>
                            </div>
                            <h3>{comments[comments.length - 1].content}</h3>

                        </div>

                    </div>


                </div>
            })}

        </div>

    )
}
