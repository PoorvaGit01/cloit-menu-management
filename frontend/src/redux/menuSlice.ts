import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchMenus, createMenu, updateMenu, deleteMenu } from "@/api/menuApi";
import { MenuItem } from "@/types/menu";

interface MenuState {
  items: MenuItem[];
  loading: boolean;
  error: string | null;
}

const initialState: MenuState = {
  items: [],
  loading: false,
  error: null,
};


export const fetchMenusThunk = createAsyncThunk<MenuItem[]>(
  "menu/fetchMenus",
  async () => {
    return await fetchMenus();
  }
);

export const createMenuThunk = createAsyncThunk<MenuItem, { title: string; parentId?: number | null }>(
  "menu/createMenu",
  async (data) => {
    return await createMenu(data);
  }
);

export const updateMenuThunk = createAsyncThunk<MenuItem, { id: number; title: string; parentId?: number | null }>(
  "menu/updateMenu",
  async ({ id, ...data }) => {
    return await updateMenu(id, data);
  }
);

export const deleteMenuThunk = createAsyncThunk<MenuItem, number>(
  "menu/deleteMenu",
  async (id) => {
    return await deleteMenu(id);
  }
);


const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenusThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMenusThunk.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchMenusThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch menus";
      })
      .addCase(createMenuThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createMenuThunk.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(createMenuThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to create menu";
      })
      .addCase(updateMenuThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateMenuThunk.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(updateMenuThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to update menu";
      })
      .addCase(deleteMenuThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteMenuThunk.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(deleteMenuThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to delete menu";
      });
  },
});

export default menuSlice.reducer;
