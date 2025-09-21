<script lang="ts" setup>
import type { VbenFormProps } from "#/adapter/form";
import type { VxeTableGridOptions } from "#/adapter/vxe-table";

import { Page } from "@vben/common-ui";
import { ElMessage ,ElButton,ElImage} from "element-plus";

import { useVbenVxeGrid } from "#/adapter/vxe-table";
import { getSongListApi } from "#/api"; // 假设你有获取歌曲接口

interface SongRow {
  id: number;
  title: string;
  artist_id: number;
  album_id: number | null;
  duration: number;
  file_url: string;
  cover_url?: string;
  genre?: string;
  release_date?: string;
  created_at: string;
}

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: [
    {
      component: "Input",
      fieldName: "title",
      label: "歌曲标题",
    },
    {
      component: "Input",
      fieldName: "genre",
      label: "风格/流派",
    },
    {
      component: "DatePicker",
      fieldName: "release_date",
      label: "发行日期",
      componentProps: {
        type: "daterange",
        format: "YYYY-MM-DD",
        valueFormat: "YYYY-MM-DD",
        startPlaceholder: "开始日期",
        endPlaceholder: "结束日期",
      },
    },
  ],
  showCollapseButton: true,
  submitOnChange: true,
  submitOnEnter: false,
};

const gridOptions: VxeTableGridOptions<SongRow> = {
  checkboxConfig: { highlight: true, labelField: "id" },
  columns: [
    { title: "ID", field: "id", minWidth: 70 },
    { title: "标题", field: "title", minWidth: 180 },
    { title: "歌手ID", field: "artist_id", minWidth: 100 },
    { title: "歌手", field: "artist_name", minWidth: 100 },
    { title: "专辑ID", field: "album_id", minWidth: 100 },
    { title: "时长(秒)", field: "duration", minWidth: 100 },
    { title: "文件URL", field: "file_url", minWidth: 200 },
    {
      title: "封面",
      field: "cover_url",
      minWidth: 120,
      slots: { default: "cover" },
    },
    { title: "风格", field: "genre", minWidth: 100 },
    { title: "发行日期", field: "release_date", minWidth: 150 },
    {
      title: "创建时间",
      field: "created_at",
      formatter: "formatDateTime",
      minWidth: 180,
    },
    {
      title: "播放",
      field: "play",
      minWidth: 160,
      slots: { default: "player" },
    }, // 新增播放列
    {
      title: "操作",
      field: "action",
      minWidth: 100,
      slots: { default: "action" }, // 新增操作列插槽
      fixed: "right",
    },
  ],
  exportConfig: {},
  height: "auto",
  keepSource: true,
  pagerConfig: {},
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const res = await getSongListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });

        // if (res.code !== 0) {
        //   ElMessage.error(res.message || "获取歌曲列表失败");
        //   return { items: [], total: 0 };
        // }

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

const [Grid,gridApi] = useVbenVxeGrid({ formOptions, gridOptions });
const apiUrl = import.meta.env.VITE_GLOB_API_URL;

import { useVbenModal, VbenButton } from "@vben/common-ui";

import ExtraModal from "./components/songMadal.vue";

const [Modal, modalApi] = useVbenModal({
  // 连接抽离的组件
  connectedComponent: ExtraModal,
});

// function openModal() {
//   modalApi.open();
// }
const addSong = async () => {
    modalApi
    .setData({
      row: {
        state: 'add'
      },
    })
    .open();
};
const editSong = async (row) => {
    modalApi
    .setData({
      row: row,
      state: 'edit'
    })
    .open();
}
</script>

<template>
  <Page auto-content-height>
    <Modal :onRefresh="gridApi.query" />
    <Grid table-title="歌曲列表">
      <template #toolbar-tools>
        <ElButton class="mr-2" type="primary" @click="addSong()">
          新增
        </ElButton>
      </template>
      <template #cover="{ row }">
        <ElImage
          v-if="row.cover_url"
          :src="apiUrl + row.cover_url"
          alt="cover"
          style="width: 50px; height: 50px; object-fit: cover"
        />
        <span v-else>-</span>
      </template>
      <!-- 播放器 -->
      <template #player="{ row }">
        <audio
          v-if="row.file_url"
          :src="apiUrl + row.file_url"
          controls
          style="width: 140px"
        />
        <span v-else>-</span>
      </template>
      <!-- 操作列插槽 -->
      <template #action="{ row }">
        <ElButton
          class="buttonEdit"
          type="primary"
          size="small"
          @click="editSong(row)"
          style=""
          >编辑</ElButton
        >
      </template>
    </Grid>
  </Page>
</template>
