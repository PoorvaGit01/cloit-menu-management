/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';

@Injectable()
export class MenuService {
  constructor(private prisma: PrismaService) {}

  async getMenus() {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const allMenus = await this.prisma.menu.findMany(); // fetch all menus flat
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-argument
    return this.buildTree(allMenus, null); // start from parentId=null
  }

  private buildTree(menus: any[], parentId: number | null) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return (
      menus
        .filter((menu) => menu.parentId === parentId)
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return
        .map((menu) => ({
          ...menu,
          // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-argument
          children: this.buildTree(menus, menu.id), // recursive call for children
        }))
    );
  }

  async getMenu(id: number) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const getMenu = await this.prisma.menu.findUnique({
      where: { id },
      include: { children: true, parent: true },
    });
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return getMenu;
  }

  async createMenu(data: CreateMenuDto) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const createMenu = await this.prisma.menu.create({ data });
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return createMenu;
  }

  async updateMenu(id: number, data: UpdateMenuDto) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const updateMenu = await this.prisma.menu.update({
      where: { id },
      data,
    });
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return updateMenu;
  }

  async deleteMenu(id: number) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const deleteMenu = await this.prisma.menu.delete({ where: { id } });
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return deleteMenu;
  }
}
