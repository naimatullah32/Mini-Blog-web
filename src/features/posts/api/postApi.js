import api from "../../../lib/axios";

// get alll posts
export const getPosts = async ()=>{
    const response = await api.get("/posts")

    return response.data;
}

export const getPostById = async (id) => {
  const response = await api.get(`/posts/${id}`);

  return response.data;
};

export const getPostComments = async (postId) => {
    const response = await api.get(`/posts/${postId}/comments`);

    return response.data;
}

export const createPost = async (postData)=>{
    const response = await api.post ("/posts", postData);

    return response.data;
}
export const updatePost = async ({ id, postData }) => {
  const response = await api.put(`/posts/${id}`, postData);
  
  return response.data;
};

export const deletePost = async (id)=>{
  const response = await api.get(`/posts/${id}`);
  return response.data
}
