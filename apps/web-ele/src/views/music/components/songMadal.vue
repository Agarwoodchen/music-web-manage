<script lang="ts" setup>
import { ref } from "vue";
import { useVbenModal } from "@vben/common-ui";
import { useVbenForm } from "#/adapter/form";
import { ElMessage } from "element-plus";
import {
  addSongApi,
  uploadFilesApi,
  getSongByIdApi,
  updateSongApi,
} from "#/api"; // 你需要在 api 里实现
// import { title } from "process";
// import { release } from "os";

interface SongRow {
  id?: number;
  title: string;
  artist_id: number;
  album_id?: number;
  duration?: number;
  file_url: string;
  cover_url?: string;
  genre?: string;
  release_date?: string;
}

// const formDataV1 = ref<SongRow>();

const props = defineProps<{
  onRefresh: () => void;
}>();

const formData = ref<SongRow>({ title: "", artist_id: 0, file_url: "" });

// 上传封面文件
const selectedCoverFile = ref<File | null>(null);
const selectedSongFile = ref<File | null>(null);
const apiUrl = import.meta.env.VITE_GLOB_API_URL;

// 表单配置
const [SongForm, formApi] = useVbenForm({
  layout: "vertical",
  schema: [
    {
      component: "Input",
      fieldName: "title",
      label: "歌曲标题",
      componentProps: { placeholder: "请输入歌曲标题" },
    },
    {
      component: "InputNumber",
      fieldName: "artist_id",
      label: "歌手ID",
      componentProps: { placeholder: "请输入歌手ID" },
    },
    {
      component: "InputNumber",
      fieldName: "album_id",
      label: "专辑ID",
      componentProps: {
        placeholder: "可选",
        value: null, // 默认值为 null
      },
    },
    {
      component: "InputNumber",
      fieldName: "duration",
      label: "时长(秒)",
      componentProps: { placeholder: "可选" },
    },
    {
      component: "Input",
      fieldName: "file_url",
      label: "音乐文件URL",
      componentProps: { placeholder: "请输入音乐文件URL" },
    },
    {
      component: "uploadSong",
      fieldName: "uploadSong",
      label: "上传歌曲",
      slots: { default: () => null },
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
      component: "Input",
      fieldName: "genre",
      label: "风格/流派",
      componentProps: { placeholder: "可选" },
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
      ElMessage.error("缺少歌曲id，无法修改");
      return;
    }
    try {
    //   console.log(values, "values");
      const { id } = formData.value.row;
      const payload = {
        ...values,
        cover_url: formData.value.row.cover_url,
        release_date: values.release_date
          ? new Date(values.release_date).toISOString().slice(0, 10)
          : null, // 格式化为 'YYYY-MM-DD'
      };

    //   console.log(payload, "payload");
      let response;

      if (formData.value.state === "edit") {
        response = await updateSongApi(id, payload);
      } else {
        response = await addSongApi(payload);
      }
      //   const res = await addSongApi(payload);
      ElMessage.success("新增歌曲成功");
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
    formData.value = modalApi.getData<Record<string, any>>();
    // console.log(formData.value);
    const rowId = formData.value?.row?.id;

    if (isOpen && rowId) {
      try {
        const res = await getSongByIdApi(rowId);
        // console.log(res);

        if (res) {
          // 如果 avatar_url 为空，使用默认头像
          const formData = {
            ...res,
            avatar_url: res.avatar_url || "/uploads/avatars/default-avatar.png",
          };
          formApi.setValues({
            // name: res.name,
            // bio: res.bio,
            // avatar_url: res.avatar_url || "/uploads/avatars/default-avatar.png",
            title: res.title,
            artist_id: res.artist_id,
            album_id: res.album_id,
            duration: res.duration,
            file_url: res.file_url,
            cover_url: res.cover_url,
            genre: res.genre,
            release_date: res.release_data,
          });
        }
      } catch (error) {
        console.error("获取歌手信息失败", error);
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
      formData.value.row.cover_url = res.cover;
    }
  } catch (err) {
    console.error("上传封面失败", err);
  }
}
// 上传音乐文件
async function handleSongFileChange(event: Event) {
  const target = event.target as HTMLInputElement;
  if (!target.files || target.files.length === 0) return;

  const file = target.files[0];
  selectedSongFile.value = file;

  const formDataUpload = new FormData();
  formDataUpload.append("song", file);

  try {
    const res = await uploadFilesApi(formDataUpload);
    if (res.song) {
      formApi.setValues({ file_url: res.song });
      formData.value.file_url = res.song;
    }
  } catch (err) {
    console.error("上传封面失败", err);
  }
}
</script>

<template>
  <Modal title="新建歌曲" width="500px">
    <SongForm>
      <template #coverPreview>
        <!-- <div>{{ formData.row.cover_url}}</div> -->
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
      <template #uploadSong>
        <input type="file" @change="handleSongFileChange" />
      </template>
    </SongForm>
  </Modal>
</template>
