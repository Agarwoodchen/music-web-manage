<script lang="ts" setup>
import type { VbenFormProps } from "#/adapter/form";
import type { VxeTableGridOptions } from "#/adapter/vxe-table";

import { Page } from "@vben/common-ui";
import { ElMessage } from "element-plus";

import { useVbenVxeGrid } from "#/adapter/vxe-table";
import { getUserListApi } from "#/api"; // 假设你有获取用户接口

interface UserRow {
  id: number;
  username: string;
  email: string;
  role: "user" | "admin";
  created_at: string;
  updated_at: string;
}

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: [
    {
      component: "Input",
      fieldName: "username",
      label: "用户名",
    },
    {
      component: "Input",
      fieldName: "email",
      label: "邮箱",
    },
    {
      component: "Select",
      fieldName: "role",
      label: "角色",
      componentProps: {
        allowClear: true,
        options: [
          { label: "普通用户", value: "user" },
          { label: "管理员", value: "admin" },
        ],
        placeholder: "请选择角色",
      },
    },
  ],
  showCollapseButton: true,
  submitOnChange: true,
  submitOnEnter: false,
};

const gridOptions: VxeTableGridOptions<UserRow> = {
  checkboxConfig: { highlight: true, labelField: "id" },
  columns: [
    { title: "ID", field: "id", minWidth: 70 },
    { title: "用户名", field: "username", minWidth: 150 },
    { title: "邮箱", field: "email", minWidth: 200 },
    { title: "角色", field: "role", minWidth: 120 },
    { title: "创建时间", field: "created_at", formatter: "formatDateTime", minWidth: 180 },
    { title: "更新时间", field: "updated_at", formatter: "formatDateTime", minWidth: 180 },
  ],
  exportConfig: {},
  height: "auto",
  keepSource: true,
  pagerConfig: {},
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const res = await getUserListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });

        // if (res.code !== 0) {
        //   ElMessage.error(res.message || "获取用户列表失败");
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

const [Grid] = useVbenVxeGrid({ formOptions, gridOptions });
</script>

<template>
  <Page auto-content-height>
    <Grid />
  </Page>
</template>
