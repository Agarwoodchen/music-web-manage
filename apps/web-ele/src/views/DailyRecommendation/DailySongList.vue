<script lang="ts" setup>
import type { VbenFormProps } from "#/adapter/form";
import type { VxeTableGridOptions } from "#/adapter/vxe-table";

import { Page } from "@vben/common-ui";
import { ElMessage, ElButton } from "element-plus";

import { useVbenVxeGrid } from "#/adapter/vxe-table";
import { getRecommendationsListApi } from "#/api"; // 需要新增/替换接口

interface RecommendationRow {
  id: number;
  rec_date: string;
  type: "song" | "artist" | "playlist" | "album" | "all";
  item_id: number;
  position: number;
  source: "admin" | "system";
  reason?: string;
  created_by?: number;
  created_at: string;
}

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: [
    {
      component: "DatePicker",
      fieldName: "rec_date",
      label: "推荐日期",
      componentProps: {
        type: "daterange",
        format: "YYYY-MM-DD",
        valueFormat: "YYYY-MM-DD",
        startPlaceholder: "开始日期",
        endPlaceholder: "结束日期",
      },
    },
    {
      component: "Select",
      fieldName: "type",
      label: "推荐类型",
      componentProps: {
        options: [
          { label: "歌曲", value: "song" },
          { label: "歌手", value: "artist" },
          { label: "歌单", value: "playlist" },
          { label: "专辑", value: "album" },
          { label: "全部", value: "" },
        ],
        clearable: true,
      },
    },
    {
      component: "Select",
      fieldName: "source",
      label: "来源",
      componentProps: {
        options: [
          { label: "系统", value: "system" },
          { label: "管理员", value: "admin" },
        ],
        clearable: true,
      },
    },
  ],
  showCollapseButton: true,
  submitOnChange: true,
  submitOnEnter: false,
};

const gridOptions: VxeTableGridOptions<RecommendationRow> = {
  checkboxConfig: { highlight: true, labelField: "id" },
  columns: [
    { title: "ID", field: "id", minWidth: 70 },
    {
      title: "名称",
      field: "item_detail", // 使用整个对象传给 formatter 或插槽
      minWidth: 170,
      formatter: ({ cellValue }) => cellValue?.title || cellValue?.name || "",
    },
    { title: "推荐日期", field: "rec_date", minWidth: 120 },
    {
      title: "推荐类型",
      field: "type",
      minWidth: 100,
      slots: { default: "typeSlot" }, // 使用自定义插槽
    },
    { title: "对象ID", field: "item_id", minWidth: 100 },
    { title: "排序位置", field: "position", minWidth: 100 },
    { title: "来源", field: "source", minWidth: 100 },
    { title: "推荐理由", field: "reason", minWidth: 200 },
    { title: "创建人ID", field: "created_by", minWidth: 100 },
    {
      title: "创建时间",
      field: "created_at",
      formatter: "formatDateTime",
      minWidth: 180,
    },
    {
      title: "操作",
      field: "action",
      minWidth: 120,
      slots: { default: "action" },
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
        const res = await getRecommendationsListApi({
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

import { useVbenModal } from "@vben/common-ui";
import ExtraModal from "./components/recommendationModal.vue"; // 需要新建/修改

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const addRecommendation = async () => {
  modalApi
    .setData({
      row: {
        state: "add",
      },
    })
    .open();
};
const editRecommendation = async (row) => {
  modalApi
    .setData({
      row: row,
      state: "edit",
    })
    .open();
};
</script>

<template>
  <Page auto-content-height>
    <Modal :onRefresh="gridApi.query" />

    <Grid table-title="每日推荐列表">
      <!-- 类型列插槽 -->
      <template #typeSlot="{ row }">
        <span
          :style="{
            color:
              row.type === 'song'
                ? '#409EFF'
                : row.type === 'artist'
                ? '#67C23A'
                : row.type === 'album'
                ? '#E6A23C'
                : row.type === 'playlist'
                ? '#F56C6C'
                : '#606266',
          }"
        >
          {{ row.type }}
        </span>
      </template>

      <!-- 工具栏插槽 -->
      <template #toolbar-tools>
        <ElButton class="mr-2" type="primary" @click="addRecommendation()">
          新增
        </ElButton>
      </template>

      <!-- 操作列插槽 -->
      <template #action="{ row }">
        <ElButton type="primary" size="small" @click="editRecommendation(row)">
          编辑
        </ElButton>
      </template>
    </Grid>
  </Page>
</template>
