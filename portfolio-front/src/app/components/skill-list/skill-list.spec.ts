import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkillService } from '../../services/skill.service';
import { SkillList } from './skill-list';

describe('SkillList', () => {
  let component: SkillList;
  let fixture: ComponentFixture<SkillList>;
  const skills = signal([
    { id: 1, name: 'Spring Boot', category: 'Backend', position: 2 },
    { id: 2, name: 'Java', category: 'Backend', position: 1 },
    { id: 3, name: 'Tailwind CSS', category: 'Frontend', position: 4 },
    { id: 4, name: 'Angular', category: 'Frontend', position: 1 },
    { id: 5, name: 'Jira', category: 'DevOps', position: 1 },
    { id: 6, name: 'Azure', category: 'DevOps', position: 5 },
    { id: 7, name: 'PowerQuery', category: 'Data', position: 1 },
    { id: 8, name: 'PowerBI', category: 'Data', position: 2 },
  ]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillList],
      providers: [
        {
          provide: SkillService,
          useValue: { skills, getIconPath: (name: string) => name },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SkillList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('displays each skill category by its configured position', () => {
    expect(component.backEndSkills().map((skill) => skill.name)).toEqual(['Java', 'Spring Boot']);
    expect(component.frontEndSkills().map((skill) => skill.name)).toEqual(['Angular', 'Tailwind CSS']);
    expect(component.devOpsSkills().map((skill) => skill.name)).toEqual(['Jira', 'Azure']);
    expect(component.dataSkills().map((skill) => skill.name)).toEqual(['PowerQuery', 'PowerBI']);
  });
});
