<script lang="ts" setup>
import { ref } from "vue";
import { useVbenModal } from "@vben/common-ui";
import { useVbenForm } from "#/adapter/form";
import { ElMessage, ElAutocomplete } from "element-plus";
import dayjs from "dayjs";

import {
  addRecommendationApi,
  updateRecommendationApi,
  getRecommendationByIdApi,
  searchResourceApi,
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

const formData = ref<{
  state: "add" | "edit";
  row?: RecommendationRow;
  type?: string;
}>({
  state: "add",
});
// 搜索结果存储
const searchOptions = ref<{ id: number; name: string }[]>([]);
// 表单配置
const [RecForm, formApi] = useVbenForm({
  layout: "vertical",
  schema: [
    // 类型选择
    {
      component: "Select",
      fieldName: "type",
      label: "类型",
      componentProps: {
        placeholder: "请选择类型",
        options: [
          { label: "歌曲", value: "song" },
          { label: "歌手", value: "artist" },
          { label: "专辑", value: "album" },
          { label: "歌单", value: "playlist" },
        ],
        clearable: false,
        onChange: (value: string) => {
          formData.value.type = value;
          formApi.setFieldValue("item_id", null);
          formApi.setFieldValue("item_name", "");
          searchOptions.value = [];
        },
      },
      required: true,
    },
    {
      component: "search",
      fieldName: "search",
      label: "搜索资源",
      slots: {
        default: ({ values }: { values: Record<string, any> }) => {
          // 返回 VNode 时，普通模板不能用 JSX，需要用 render 函数或写成字符串/组件
          // 这里可以直接在模板里用 <template #avatarPreview> 方式显示
          return null; // 在模板里用插槽显示
        },
      },
    },
    {
      component: "DatePicker",
      fieldName: "rec_date",
      label: "推荐日期",
      componentProps: {
        type: "date",
        placeholder: "请选择日期",
        valueFormat: "YYYY-MM-DD",
      },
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
            type: res.type,
          });
        }
        formData.value.type = res.type;
      } catch (error) {
        console.error("获取推荐信息失败", error);
      }
    }
  },
});
const state = ref("");
// 模糊搜索函数
let timeout: ReturnType<typeof setTimeout> | null = null;

const querySearchAsync = (
  queryString: string,
  cb: (results: { value: string; id: number }[]) => void
) => {
  // console.log(formData.value);

  if (!formData.value.type) {
    ElMessage.warning("请先选择类型");
    return;
  }
  if (!queryString) {
    cb([]);
    return;
  }
  //   console.log(queryString);

  // 防抖：清除之前的请求延迟
  if (timeout) clearTimeout(timeout);

  timeout = setTimeout(async () => {
    try {
      const res = await searchResourceApi({
        type: formData.value.type as any,
        keyword: queryString,
      });
      console.log(res);

      // 保存原始结果到 searchOptions
      searchOptions.value = res || [];

      // 转换成 el-autocomplete 可用格式
      const formatted = searchOptions.value.map((item: any) => ({
        value: item.name,
        id: item.id,
      }));

      cb(formatted);
    } catch (error) {
      console.error("搜索资源失败", error);
      cb([]);
    }
  }, 300); // 300ms 防抖
};
const handleSelect = (item: Record<string, any>) => {
  console.log(item);
  formApi.setValues({
    item_id: item.id,
  });
};


// 输入框失焦时检查是否选择了有效项
const handleBlur = () => {
  const match = searchOptions.value.find(
    (opt) => opt.name === state.value
  );
  if (!match) {
    state.value = ""; // 清空非法输入
    formApi.setValues({ item_id: null });
    ElMessage.warning("请从下拉选项中选择，而不是直接输入");
  }
};
</script>

<template>
  <Modal title="每日推荐" width="500px">
    <RecForm>
      <template #search="{ values }">
        <!-- <div>{{ formDataV1 }}</div> -->
        <ElAutocomplete
          v-model="state"
          :fetch-suggestions="querySearchAsync"
          placeholder="Please input"
          @select="handleSelect"
           @blur="handleBlur"
        />
      </template>
    </RecForm>
  </Modal>
</template>
