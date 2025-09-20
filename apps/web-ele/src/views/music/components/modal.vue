<script lang="ts" setup>
import { ref } from "vue";
import { useVbenModal } from "@vben/common-ui";
import { useVbenForm } from "#/adapter/form";
// import { message } from 'ant-design-vue';
import { ElMessage } from "element-plus";
import {
  getArtistByIdApi,
  uploadFilesApi,
  updateArtistApi,
  addArtistApi,
} from "#/api"; // 你需要在 api 里实现

interface ArtistRow {
  id: number;
  name: string;
  bio: string;
  avatar_url: string;
  created_at: string;
}

const props = defineProps<{
  onRefresh: () => void;
}>();

// 用于存储传入的数据
const formDataV1 = ref<ArtistRow>();

// 表单配置
const [ArtistForm, formApi] = useVbenForm({
  layout: "vertical",
  schema: [
    {
      component: "Input",
      fieldName: "name",
      label: "歌手名",
      componentProps: {
        placeholder: "请输入歌手名",
      },
    },
    {
      component: "Input",
      fieldName: "bio",
      label: "简介",
      componentProps: {
        placeholder: "请输入歌手简介",
      },
    },
    {
      component: "Input",
      fieldName: "avatar_url",
      label: "头像URL",
      componentProps: {
        placeholder: "请输入头像URL或上传",
      },
    },
    {
      component: "Custom",
      fieldName: "avatarPreview",
      label: "头像预览",
      slots: {
        default: ({ values }: { values: Record<string, any> }) => {
          // 返回 VNode 时，普通模板不能用 JSX，需要用 render 函数或写成字符串/组件
          // 这里可以直接在模板里用 <template #avatarPreview> 方式显示
          return null; // 在模板里用插槽显示
        },
      },
    },
    {
      component: "uploadAvatar",
      fieldName: "uploadAvatar",
      label: "上传头像",
      slots: {
        default: ({ values }: { values: Record<string, any> }) => {
          // 返回 VNode 时，普通模板不能用 JSX，需要用 render 函数或写成字符串/组件
          // 这里可以直接在模板里用 <template #avatarPreview> 方式显示
          return null; // 在模板里用插槽显示
        },
      },
    },
  ],
  handleSubmit: async (values) => {
    if (formDataV1.value.state === "edit" && !formDataV1?.value.row.id) {
      ElMessage.error("缺少歌手ID，无法修改");
      return;
    }

    try {
      const dataToUpdate = { ...values, id: formDataV1?.value.row.id };
      let response;

      if (formDataV1.value.state === "edit") {
        response = await updateArtistApi(dataToUpdate);
      } else {
        response = await addArtistApi(dataToUpdate);
      }

      ElMessage.success(
        formDataV1.value.state === "edit" ? "修改成功" : "新增成功"
      );
      modalApi.close();
      props.onRefresh();
    } catch (error: any) {
      console.error(error);
      ElMessage.error(`请求异常: ${error.message || error}`);
    }
  },
});

// 弹窗配置
const [Modal, modalApi] = useVbenModal({
  footer: false,
  onOpenChange: async (isOpen: boolean) => {
    formDataV1.value = modalApi.getData<Record<string, any>>();
    const rowId = formDataV1.value?.row?.id;
    // console.log(formDataV1.value.state); //edit || add

    // console.log(rowId, "rowId");

    if (isOpen && rowId) {
      try {
        const res = await getArtistByIdApi(rowId);
        // console.log(res);

        if (res) {
          // 如果 avatar_url 为空，使用默认头像
          const formData = {
            ...res,
            avatar_url: res.avatar_url || "/uploads/avatars/default-avatar.png",
          };
          formApi.setValues({
            name: res.name,
            bio: res.bio,
            avatar_url: res.avatar_url || "/uploads/avatars/default-avatar.png",
          });
        }
      } catch (error) {
        console.error("获取歌手信息失败", error);
      }
    }
  },
});

const apiUrl = import.meta.env.VITE_GLOB_API_URL;

const selectedFile = ref<File | null>(null);

async function handleFileChange(event: Event, values: Record<string, any>) {
  const target = event.target as HTMLInputElement;
  if (!target.files || target.files.length === 0) return;

  const file = target.files[0];
  selectedFile.value = file;

  // 构造 FormData
  const formData = new FormData();
  formData.append("avatar", file);

  try {
    const res = await uploadFilesApi(formData); // 调用接口上传
    // console.log("上传成功", res);

    // 上传成功后，把返回的 URL 设置到表单值里
    if (res.avatar) {
      //   formDataV1.row.avatar_url = res.avatar;
      formApi.setValues({
        avatar_url: res.avatar || "/uploads/avatars/default-avatar.png",
      });
      formDataV1.value.row.avatar_url = res.avatar;
    }
  } catch (err) {
    console.error("上传失败", err);
  }
}
</script>

<template>
  <Modal title="编辑歌手信息" width="500px">
    <ArtistForm>
      <!-- 头像预览插槽 -->
      <template #avatarPreview="{ values }">
        <!-- <div>{{ formDataV1 }}</div> -->
        <img
          :src="
            apiUrl + formDataV1?.row?.avatar_url ||
            '/uploads/avatars/default-avatar.png'
          "
          :alt="formDataV1?.row?.name"
          style="width: 80px; height: 80px; border-radius: 50%; margin-top: 5px"
          fit="cover"
        />
      </template>
      <template #uploadAvatar="{ values }">
        <!-- <div>{{ values + "cascsa" }}</div> -->
        <input type="file" @change="(e) => handleFileChange(e, values)" />
      </template>
    </ArtistForm>
  </Modal>
</template>
