import { Controller, Get } from '@nestjs/common';
import { ConversionsService } from './conversions.service';

@Controller('conversions')
export class ConversionsController {

    constructor(private conversionsService: ConversionsService) {
        
    }

    @Get()
    public async getAll(){
        return "Wello Horld";
    }
}
