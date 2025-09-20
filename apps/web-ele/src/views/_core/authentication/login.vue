<script lang="ts" setup>
import type { VbenFormSchema } from '@vben/common-ui';
import type { BasicOption } from '@vben/types';

import { computed, markRaw } from 'vue';

import { AuthenticationLogin, SliderCaptcha, z } from '@vben/common-ui';
import { $t } from '@vben/locales';

import { useAuthStore } from '#/store';

defineOptions({ name: 'Login' });

const authStore = useAuthStore();

const MOCK_USER_OPTIONS: BasicOption[] = [
  {
    label: 'Super',
    value: 'vben',
  },
  {
    label: 'Admin',
    value: 'admin',
  },
  {
    label: 'User',
    value: 'jack',
  },
];

const formSchema = computed((): VbenFormSchema[] => {
  return [
    {
      component: 'VbenInput',
      componentProps: {
        placeholder: 'Enter your email',
      },
      fieldName: 'email',
      label: 'Email',
      defaultValue: 'admin@example.com', // 默认值
      rules: z.string().min(1, { message: 'Email is required' }).email({ message: 'Invalid email' }),
    },
    {
      component: 'VbenInputPassword',
      componentProps: {
        placeholder: 'Enter your password',
      },
      fieldName: 'password',
      label: 'Password',
      defaultValue: '123456', // 默认值
      rules: z.string().min(1, { message: 'Password is required' }),
    },
  ];
});
</script>

<template>
  <AuthenticationLogin
    :form-schema="formSchema"
    :loading="authStore.loginLoading"
    @submit="authStore.authLogin"
  />
</template>
