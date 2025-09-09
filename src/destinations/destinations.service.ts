import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateDestinationDto } from './dto/create-destination.dto';
import { UpdateDestinationDto } from './dto/update-destination.dto';

@Injectable()
export class DestinationsService {
  constructor(private prisma: PrismaService) {}

  // --Create destination
  async create(userId: number, createDestinationDto: CreateDestinationDto) {
    return this.prisma.destination.create({
      data: {
        ...createDestinationDto,
        travelDate: new Date(createDestinationDto.travelDate).toISOString(),
        userId,
      },
    });
  }

  // --find all destinations
  async findAll(userId: number) {
    return this.prisma.destination.findMany({
      where: { userId },
    });
  }

  //--find by id
  async findOne(userId: number, id: number) {
    //fetch destination from DB
    const destination = await this.prisma.destination.findFirst({
      where: { id, userId },
    });
    if (!destination) {
      throw new NotFoundException(
        `Destination is not found with this id: ${id}`,
      );
    }
    return destination;
  }
  //---Update by id
  async update(
    userId: number,
    id: number,
    updateDestinationDto: UpdateDestinationDto,
  ) {
    await this.findOne(userId, id);
    return this.prisma.destination.update({
      where: { id },
      data: updateDestinationDto,
    });
  }

  //---Delete remove by id
  async removeDestination(userId: number, id: number) {
    const destinationById = await this.findOne(userId, id);
    if (!destinationById) {
      throw new NotFoundException(
        `Destination is not found with this id: ${id}`,
      );
    }
    return this.prisma.destination.delete({
      where: { id },
    });
  }
}
