import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
export default function PostsDetails() {
    let { id } = useParams()
    useEffect(() => {
        getPostDetails()
    }, [])
    let [post, setPost] = useState(null)
    async function getPostDetails() {
        let { data } = await axios.get(`https://linked-posts.routemisr.com/posts/${id}`, {
            headers: {
                token: localStorage.getItem("token")
            }
        })
        setPost(data.post)
        console.log(data);


    }

    return (
        <div>
            {post && <div className='cardItem rounded-3xl my-5 pt-3 bg-white'>
                <div className='cardBody'>
                    <div className='cardItem-Avatar'>
                        <div className="flex items-center gap-4">
                            <img className="w-10 h-10 rounded-full" src={post.user.photo} alt="" />
                            <div className="font-medium dark:text-white">
                                <div className='text-black'>{post.user.name}</div>
                                <div className="text-sm text-black ">{new Date(post.createdAt).toLocaleDateString()} {new Date(post.createdAt).toLocaleTimeString()}</div>
                            </div>
                        </div>
                    </div>

                    <p className='text-black my-4'>{post.body}</p>
                    <img src={post.image} className='w-full rounded-2xl' alt={post.body} />
                </div>
                <div className='cardFooter mt-4 pb-3'>
                    <div className='flex justify-between'>
                        <h2 className='text-black'> {post.comments.length} Comments</h2>
                    </div>


                </div>
                {post.comments.map((comment) => {
                    return <div key={comment._id} className='bg-gray-400 p-5 rounded-2xl my-5'>
                        <div className='cardItem-Avatar'>
                            <div className="flex items-center gap-4">
                                <img className="w-10 h-10 rounded-full" src={comment.commentCreator.photo} alt="" />
                                <div className="font-medium dark:text-white">
                                    <div className='text-black'>{comment.commentCreator.name}</div>
                                    <div className="text-sm text-black ">{new Date(comment.createdAt).toLocaleDateString()} {new Date(comment.createdAt).toLocaleTimeString()}</div>
                                </div>
                            </div>
                            <h3>{comment.content}</h3>

                        </div>

                    </div>
                })}


            </div>}

        </div>
    )
}
