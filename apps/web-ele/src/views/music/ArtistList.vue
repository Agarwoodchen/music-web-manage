<script lang="ts" setup>
import type { VbenFormProps } from "#/adapter/form";
import type { VxeTableGridOptions } from "#/adapter/vxe-table";

import { Page } from "@vben/common-ui";
import { ElImage, ElButton } from "element-plus"; // 使用 element-plus 图片组件
import { useVbenVxeGrid } from "#/adapter/vxe-table";
import { getArtistsListApi } from "#/api"; // 你需要在 api 里实现

const apiUrl = import.meta.env.VITE_GLOB_API_URL;

interface ArtistRow {
  id: number;
  name: string;
  bio: string | null;
  avatar_url: string | null;
  created_at: string;
}

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: [
    {
      component: "Input",
      fieldName: "name",
      label: "歌手名",
      componentProps: {
        placeholder: "请输入歌手名",
      },
    },
  ],
  showCollapseButton: true,
  submitOnChange: true,
  submitOnEnter: false,
};

const gridOptions: VxeTableGridOptions<ArtistRow> = {
  columns: [
    { title: "ID", field: "id", minWidth: 70 },
    { title: "歌手名", field: "name", minWidth: 150 },
    { title: "简介", field: "bio", minWidth: 250 },
    {
      title: "头像",
      field: "avatar_url",
      minWidth: 120,
      slots: { default: "avatar" }, // 指定插槽名称
    },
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
      slots: { default: "action" }, // 新增操作列插槽
      fixed: "right",
    },
  ],

  height: "auto",
  pagerConfig: {},
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const res = await getArtistsListApi({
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

function editArtist(row: ArtistRow) {
  // 这里可以打开弹窗或跳转页面编辑歌手信息
  //   console.log("编辑歌手", row);
  modalApi
    .setData({
      row: row,
      state: 'edit'
    })
    .open();
}

import { useVbenModal, VbenButton } from "@vben/common-ui";

import ExtraModal from "./components/modal.vue";

const [Modal, modalApi] = useVbenModal({
  // 连接抽离的组件
  connectedComponent: ExtraModal,
});

// function openModal() {
//   modalApi.open();
// }
const addArtist = async () => {
    modalApi
    .setData({
      row: {
        state: 'add'
      },
    })
    .open();
};
</script>

<template>
  <Page auto-content-height>
    <Modal :onRefresh="gridApi.query" />
    <Grid table-title="歌手列表">
      <template #toolbar-tools>
        <ElButton class="mr-2" type="primary" @click="addArtist()">
          新增
        </ElButton>
      </template>
      <!-- 头像列插槽 -->
      <template #avatar="{ row }">
        <ElImage
          v-if="row.avatar_url"
          :src="apiUrl + row.avatar_url"
          :alt="row.name"
          style="margin-top: 5px; width: 27px; height: 27px; border-radius: 50%"
          fit="cover"
        />
        <span v-else>无</span>
      </template>

      <!-- 操作列插槽 -->
      <template #action="{ row }">
        <ElButton
          class="buttonEdit"
          type="primary"
          size="small"
          @click="editArtist(row)"
          style=""
          >编辑</ElButton
        >
      </template>
    </Grid>
  </Page>
</template>
<style scoped>
/* .buttonEdit {
  color: aqua;
  cursor: pointer;
}
.buttonEdit:hover {
  color: rgb(157, 218, 218);
  cursor: pointer;
} */
</style>
