export class OnlineCourse {
  courseId: number;
  title: string;
  description: string;
  duration: number;
  lecturer: string;
  category: string;
  promote: boolean;
  courseImage: string;

  constructor(
    courseId: number,
    title: string,
    description: string,
    duration: number,
    lecturer: string,
    category: string,
    promote: boolean,
    courseImage: string
  ) {
    this.courseId = courseId;
    this.title = title;
    this.description = description;
    this.duration = duration;
    this.lecturer = lecturer;
    this.category = category;
    this.promote = promote;
    this.courseImage = courseImage;
  }
}