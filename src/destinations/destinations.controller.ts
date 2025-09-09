import {
  Controller,
  UseGuards,
  Request,
  Body,
  Post,
  Get,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { DestinationsService } from './destinations.service';
import { CreateDestinationDto } from './dto/create-destination.dto';
import { UpdateDestinationDto } from './dto/update-destination.dto';

//creating new dest
//fetching all desc
//delete, update -> problem -> auth user
//use JwtAuthGuard

@Controller('destinations')
@UseGuards(JwtAuthGuard)
export class DestinationsController {
  constructor(private readonly destinationsService: DestinationsService) {}

  //---create destination
  @Post('create-destination')
  create(@Request() req, @Body() createDestinationDto: CreateDestinationDto) {
    return this.destinationsService.create(
      req.user.userId,
      createDestinationDto,
    );
  }

  //Get all destinations of user
  @Get('get-travels')
  findAll(@Request() req) {
    return this.destinationsService.findAll(req.user.userId);
  }
  //Get destination by id
  @Get('travel/:id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.destinationsService.findOne(req.user.userId, +id);
  }

  //Update destination
  @Patch(':id')
  update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateDestinationDto: UpdateDestinationDto,
  ) {
    return this.destinationsService.update(
      req.user.userId,
      +id,
      updateDestinationDto,
    );
  }
  //Delete destination
  @Delete(':id')
  remove(@Request() req, @Param('id') id: string) {
    return this.destinationsService.removeDestination(req.user.userId, +id);
  }
}
