import {
  FactorySkillContentDto,
  factorySkillContentDto,
} from '../../../../types/FactorySkillContentDto';

export interface AddVersionToSkillRequest {
  /** The skill id. */
  id: string;
  body: FactorySkillContentDto;
}
