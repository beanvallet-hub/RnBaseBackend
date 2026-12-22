import { Controller, Get, Post, Body } from '@nestjs/common';

const expenses = [
  {
    id: 1,
    title: 'Gas',
    amount: 4500,
  },
  {
    id: 2,
    title: 'Lunch',
    amount: 400,
  },
  {
    id: 3,
    title: 'Groceries',
    amount: 12300,
  },
  {
    id: 4,
    title: 'Fuel',
    amount: 3500,
  },
];

@Controller('expenses')
export class ExpenseController {
  @Post()
  async create(@Body() createTaskDto) {
    await new Promise((res, rej) => {
      setTimeout(() => {
        expenses.push({ ...createTaskDto });

        res(1);
      }, 2000);
    });
  }

  @Get()
  findAll() {
    return expenses;
  }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.taskService.remove(+id);
  // }
}
