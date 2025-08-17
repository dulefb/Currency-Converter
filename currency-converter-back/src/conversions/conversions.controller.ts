import { Controller, Get } from '@nestjs/common';
import { ConversionsService } from './conversions.service';

@Controller('conversions')
export class ConversionsController {

    constructor(private conversionsService: ConversionsService) {
        
    }

    @Get('get-all-conversions')
    public async getAll(){
        return "Wello Horld";
    }
}
