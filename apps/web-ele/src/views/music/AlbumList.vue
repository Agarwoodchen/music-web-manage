<script lang="ts" setup>
import type { VbenFormProps } from "#/adapter/form";
import type { VxeTableGridOptions } from "#/adapter/vxe-table";

import { Page } from "@vben/common-ui";
import { ElImage, ElButton } from "element-plus"; // element-plus 图片组件
import { useVbenVxeGrid } from "#/adapter/vxe-table";
import { getAlbumsListApi } from "#/api"; // 你需要在 api 里实现
import { useVbenModal } from "@vben/common-ui";
import AlbumModal from "./components/albumsMadal.vue"; // 弹窗组件

const apiUrl = import.meta.env.VITE_GLOB_API_URL;

interface AlbumRow {
  id: number;
  title: string;
  artist_name: string; // 可以通过联表查询返回歌手名
  cover_url: string | null;
  release_date: string | null;
  created_at: string;
}

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: [
    {
      component: "Input",
      fieldName: "title",
      label: "专辑名",
      componentProps: {
        placeholder: "请输入专辑名",
      },
    },
  ],
  showCollapseButton: true,
  submitOnChange: true,
  submitOnEnter: false,
};

const gridOptions: VxeTableGridOptions<AlbumRow> = {
  columns: [
    { title: "ID", field: "id", minWidth: 70 },
    { title: "专辑名", field: "title", minWidth: 150 },
    { title: "歌手", field: "artist_name", minWidth: 150 },
    {
      title: "封面",
      field: "cover_url",
      minWidth: 120,
      slots: { default: "cover" },
    },
    { title: "发行日期", field: "release_date", minWidth: 120 },
    {
      title: "创建时间",
      field: "created_at",
      formatter: "formatDateTime",
      minWidth: 180,
    },
    {
      title: "操作",
      field: "action",
      minWidth: 100,
      slots: { default: "action" },
      fixed: "right",
    },
  ],
  height: "auto",
  pagerConfig: {},
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const res = await getAlbumsListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });

        return {
          items: res.list || [],
          total: res.total || 0,
        };
      },
    },
  },
  toolbarConfig: {
    custom: true,
    export: true,
    refresh: true,
    resizable: true,
    search: true,
    zoom: true,
  },
};

const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: AlbumModal,
});

function editAlbum(row: AlbumRow) {
  modalApi.setData({ row, state: "edit" }).open();
}

const addAlbum = async () => {
  modalApi.setData({ row: { state: "add" } }).open();
};
</script>

<template>
  <Page auto-content-height>
    <Modal :onRefresh="gridApi.query" />
    <Grid table-title="专辑列表">
      <template #toolbar-tools>
        <ElButton class="mr-2" type="primary" @click="addAlbum()">
          新增
        </ElButton>
      </template>

      <!-- 封面列插槽 -->
      <template #cover="{ row }">
        <ElImage
          v-if="row.cover_url"
          :src="apiUrl + row.cover_url"
          :alt="row.title"
          style="margin-top: 5px; width: 40px; height: 40px; border-radius: 4px"
          fit="cover"
        />
        <span v-else>无</span>
      </template>

      <!-- 操作列插槽 -->
      <template #action="{ row }">
        <ElButton
          type="primary"
          size="small"
          @click="editAlbum(row)"
        >
          编辑
        </ElButton>
      </template>
    </Grid>
  </Page>
</template>

<style scoped>
/* 可根据需要自定义按钮样式 */
</style>
