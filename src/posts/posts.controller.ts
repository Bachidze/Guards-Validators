import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { HasPermissonGuard } from 'src/guards/hasPermission.guard';
import { IsAdmin, IseDitor, IsViewer } from 'src/guards/role.guard';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @UseGuards(IseDitor)
  @Post()
  create(@Body() createPostDto: CreatePostDto) {
    return this.postsService.create(createPostDto);
  }

  @UseGuards(IsViewer)
  @Get()
  findAll() {
    return this.postsService.findAll();
  }
  @UseGuards(IsViewer)
  @Get(':id')
  findOne(@Param('id',ParseIntPipe) id: string) {
    return this.postsService.findOne(+id);
  }
  @UseGuards(IseDitor)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePostDto: UpdatePostDto) {
    return this.postsService.update(+id, updatePostDto);
  }

  @UseGuards(IsAdmin)
  @Delete(':id')
  remove(@Param('id',ParseIntPipe) id: string) {
    return this.postsService.remove(+id);
  }
}
