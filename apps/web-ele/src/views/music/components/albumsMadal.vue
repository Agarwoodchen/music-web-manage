<script lang="ts" setup>
import { ref } from "vue";
import { useVbenModal } from "@vben/common-ui";
import { useVbenForm } from "#/adapter/form";
import { ElMessage } from "element-plus";
import {
  addAlbumApi,
  uploadFilesApi,
  getAlbumByIdApi,
  updateAlbumApi,
} from "#/api"; // 你需要在 api 里实现

interface AlbumRow {
  id?: number;
  title: string;
  artist_id: number;
  cover_url?: string;
  release_date?: string;
}

const props = defineProps<{
  onRefresh: () => void;
}>();

const formData = ref<AlbumRow>({ title: "", artist_id: 0 });

// 上传封面文件
const selectedCoverFile = ref<File | null>(null);
const apiUrl = import.meta.env.VITE_GLOB_API_URL;

// 表单配置
const [AlbumForm, formApi] = useVbenForm({
  layout: "vertical",
  schema: [
    {
      component: "Input",
      fieldName: "title",
      label: "专辑标题",
      componentProps: { placeholder: "请输入专辑标题" },
    },
    {
      component: "InputNumber",
      fieldName: "artist_id",
      label: "歌手ID",
      componentProps: { placeholder: "请输入歌手ID" },
    },
    {
      component: "Input",
      fieldName: "cover_url",
      label: "封面URL",
      componentProps: { placeholder: "可选" },
    },
    {
      component: "Custom",
      fieldName: "coverPreview",
      label: "封面预览",
      slots: { default: () => null },
    },
    {
      component: "uploadCover",
      fieldName: "uploadCover",
      label: "上传封面",
      slots: { default: () => null },
    },
    {
      component: "DatePicker",
      fieldName: "release_date",
      label: "发行日期",
      componentProps: { type: "date", placeholder: "可选" },
    },
  ],
  handleSubmit: async (values) => {
    if (formData.value.state === "edit" && !formData.value.row.id) {
      ElMessage.error("缺少专辑id，无法修改");
      return;
    }
    try {
      const { id } = formData.value.row;
      const payload = {
        ...values,
        release_date: values.release_date
          ? new Date(values.release_date).toISOString().slice(0, 10)
          : null,
      };

      if (id) {
        await updateAlbumApi(id, payload);
        ElMessage.success("更新专辑成功");
      } else {
        await addAlbumApi(payload);
        ElMessage.success("新增专辑成功");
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
    formData.value = modalApi.getData<Record<string, any>>() || {};
    const rowId = formData.value?.row.id;

    if (isOpen && rowId) {
      try {
        const res = await getAlbumByIdApi(rowId);
        if (res) {
          formApi.setValues({
            title: res.title,
            artist_id: res.artist_id,
            cover_url: res.cover_url,
            release_date: res.release_date,
          });
        }
      } catch (error) {
        console.error("获取专辑信息失败", error);
      }
    }
  },
});

// 上传封面文件
async function handleCoverFileChange(event: Event) {
  const target = event.target as HTMLInputElement;
  if (!target.files || target.files.length === 0) return;

  const file = target.files[0];
  selectedCoverFile.value = file;

  const formDataUpload = new FormData();
  formDataUpload.append("cover", file);

  try {
    const res = await uploadFilesApi(formDataUpload);
    if (res.cover) {
      formApi.setValues({ cover_url: res.cover });
      formData.value.cover_url = res.cover;
    }
  } catch (err) {
    console.error("上传封面失败", err);
  }
}
</script>

<template>
  <Modal title="新建专辑" width="500px">
    <AlbumForm>
      <template #coverPreview>
        <img
          v-if="formData.row.cover_url"
          :src="apiUrl + formData.row.cover_url"
          alt="封面"
          style="
            width: 80px;
            height: 80px;
            margin-top: 5px;
            object-fit: cover;
            border-radius: 4px;
          "
        />
      </template>
      <template #uploadCover>
        <input type="file" @change="handleCoverFileChange" />
      </template>
    </AlbumForm>
  </Modal>
</template>
