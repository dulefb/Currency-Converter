import { Test, TestingModule } from '@nestjs/testing';
import { EmmiterService } from './emmiter.service';

describe('EmmiterService', () => {
  let service: EmmiterService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EmmiterService],
    }).compile();

    service = module.get<EmmiterService>(EmmiterService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
