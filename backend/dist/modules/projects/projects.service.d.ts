import { Repository } from 'typeorm';
import { ProjectEntity } from './project.entity';
export declare class ProjectsService {
    private readonly repo;
    constructor(repo: Repository<ProjectEntity>);
    list(): Promise<ProjectEntity[]>;
    register(input: {
        name: string;
        geojson: string;
        ipfsHash: string;
    }): Promise<ProjectEntity>;
}
