import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../common/prisma.service'
import { CreateTaskDto } from './dto/create-task.dto'
import { UpdateTaskDto } from './dto/update-task.dto'

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateTaskDto) {
    return this.prisma.task.create({
      data: {
        title: dto.title,
        userId,
      },
    })
  }

  async findAll(userId: number) {
    return this.prisma.task.findMany({ where: { userId } })
  }

  async update(id: number, userId: number, dto: UpdateTaskDto) {
    const task = await this.prisma.task.findFirst({
      where: { id, userId },
    })
    if (!task) throw new NotFoundException('Tarefa não encontrada')

    return this.prisma.task.update({
      where: { id },
      data: dto,
    })
  }

  async remove(id: number, userId: number) {
    const task = await this.prisma.task.findFirst({
      where: { id, userId },
    })
    if (!task) throw new NotFoundException('Tarefa não encontrada')

    return this.prisma.task.delete({ where: { id } })
  }
}
