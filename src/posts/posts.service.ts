import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  posts = [
    { id: 1, title: 'title 1', content: 'content 1' },
    { id: 2, title: 'title 2', content: 'content 2' },
    { id: 3, title: 'title 3', content: 'content 3' },
    { id: 4, title: 'title 4', content: 'content 4' },
  ];
  create(createPostDto: CreatePostDto) {
    const lastId = this.posts[this.posts.length - 1]?.id || 0;
    let newPost = {
      id: lastId + 1,
      title: createPostDto.title,
      content: createPostDto.content,
    };
    this.posts.push(newPost);
    return newPost;
  }

  findAll() {
    return this.posts;
  }

  findOne(id: number) {
    let post = this.posts.find((el) => el.id === id);
    if (!post) throw new NotFoundException();
    return post;
  }

  update(id: number, updatePostDto: UpdatePostDto) {
    const index = this.posts.findIndex((el) => el.id === id);
    if (index === -1) throw new NotFoundException();
    this.posts[index] = {
      ...this.posts[index],
      title: updatePostDto.title || this.posts[index].title,
      content: updatePostDto.content || this.posts[index].content,
    };
    return this.posts[index];
  }

  remove(id: number) {
    const index = this.posts.findIndex((el) => el.id === id);
    if (index === -1) throw new NotFoundException();
    let deletedPost = this.posts.splice(index, 1);
    return deletedPost;
  }
}
