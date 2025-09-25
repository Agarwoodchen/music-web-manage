<script lang="ts" setup>
import { ref } from "vue";
import { useVbenModal } from "@vben/common-ui";
import { useVbenForm } from "#/adapter/form";
import { ElMessage } from "element-plus";
import dayjs from "dayjs";

import {
  addRecommendationApi,
  updateRecommendationApi,
  getRecommendationByIdApi,
} from "#/api";

interface RecommendationRow {
  id?: number;
  rec_date: string;
  type: "song" | "artist" | "playlist" | "album";
  item_id: number;
  position: number;
  source: "admin" | "system";
  reason?: string;
}

const props = defineProps<{
  onRefresh: () => void;
}>();

const formData = ref<{ state: "add" | "edit"; row?: RecommendationRow; type?: string }>({
  state: "add",
});

// 表单配置
const [RecForm, formApi] = useVbenForm({
  layout: "vertical",
  schema: [
    {
      component: "DatePicker",
      fieldName: "rec_date",
      label: "推荐日期",
      componentProps: { type: "date", placeholder: "请选择日期", valueFormat: "YYYY-MM-DD" },
    },
    {
      component: "InputNumber",
      fieldName: "item_id",
      label: "对象ID",
      componentProps: { placeholder: "请输入对象ID" },
    },
    {
      component: "InputNumber",
      fieldName: "position",
      label: "排序顺序",
      componentProps: { min: 0, placeholder: "数字越小越靠前" },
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
        clearable: false,
      },
    },
    {
      component: "Input",
      fieldName: "reason",
      label: "推荐理由",
      componentProps: { placeholder: "例如：热门/新歌/编辑精选" },
    },
  ],
  handleSubmit: async (values) => {
     try {
    const payload = {
      ...values,
      type: formData.value.type, // 固定类型由外部传入
    };

    // 校验 rec_date
    if (payload.rec_date) {
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(payload.rec_date)) {
        // 自动修正为 YYYY-MM-DD
        payload.rec_date = dayjs(payload.rec_date).isValid()
          ? dayjs(payload.rec_date).format("YYYY-MM-DD")
          : dayjs().format("YYYY-MM-DD"); // 如果原本无效，就给今天
      }
    } else {
      // 如果没传，默认给今天
      payload.rec_date = dayjs().format("YYYY-MM-DD");
    }

    if (formData.value.state === "edit" && formData.value.row?.id) {
      await updateRecommendationApi(formData.value.row.id, payload);
      ElMessage.success("更新推荐成功");
    } else {
      await addRecommendationApi(payload);
      ElMessage.success("新增推荐成功");
    }

    modalApi.close();
    props.onRefresh();
  } catch (err: any) {
    console.error(err);
    ElMessage.error(`请求异常: ${err.message || err}`);
  }
  },
});

// 弹窗配置
const [Modal, modalApi] = useVbenModal({
  footer: false,
  onOpenChange: async (isOpen: boolean) => {
    const data = modalApi.getData<Record<string, any>>() || {};
    formData.value = data;

    if (isOpen && data.state === "edit" && data.row?.id) {
      try {
        const res = await getRecommendationByIdApi(data.row.id);
        if (res) {
          formApi.setValues({
            rec_date: res.rec_date,
            item_id: res.item_id,
            position: res.position,
            source: res.source,
            reason: res.reason,
          });
        }
      } catch (error) {
        console.error("获取推荐信息失败", error);
      }
    } 
  },
});
</script>

<template>
  <Modal title="每日推荐" width="500px">
    <RecForm />
  </Modal>
</template>
