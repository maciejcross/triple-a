import axios from "axios";
import { useCallback, useMemo } from "react";
import { toast } from "react-hot-toast";

import useCurrentUser from "./useCurrentUser";
import useLoginModal from "./useLoginModal";
import usePost from "./usePost";
import usePosts from "./usePosts";

const useDeletePost = ({ postId, userId }: { postId: string, userId?: string }) => {
  const { data: currentUser } = useCurrentUser();
  const { mutate: mutateFetchedPost } = usePost(postId);
  const { mutate: mutateFetchedPosts } = usePosts(userId);

  const loginModal = useLoginModal();

  const canDelete = useMemo(() => {
    if (currentUser && currentUser?.id === userId) {
        return true;
    } else { 
        return false
    };
  }, [currentUser]);

  const deletePost = useCallback(async () => {
    if (!currentUser) {
      return loginModal.onOpen();
    }

    try {
      let request;

      if (canDelete) {
        request = () => axios.delete('/api/posts', { data: { postId } });

        await request();
        mutateFetchedPost();
        mutateFetchedPosts();

        toast.success('Success');
      } else {
        toast.error('Not authorized to delete.');
      }
    } catch (error) {
      toast.error('Something went wrong');
    }
  }, [currentUser, canDelete, postId, mutateFetchedPosts, mutateFetchedPost, loginModal]);

  return {
    canDelete,
    deletePost,
  }
}

export default useDeletePost;