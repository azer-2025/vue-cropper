<template>
  <a-modal v-model:visible="visible" title="编辑图片" :footer="false" @cancel="closeModal">
    <vue-cropper ref="cropperRef" :img="imageUrl" :autoCrop="true" :fixedBox="false" :centerBox="true" :canMoveBox="true"
      :info="true" outputType="png" />
    <!-- 图片操作 -->
    <div style="margin-bottom: 16px;"></div>
    <div class="image-cropper-action">
      <a-space>
        <a-button @click="rotateLeft">向左旋转</a-button>
        <a-button @click="rotateRight">向右旋转</a-button>
        <a-button @click="changeScale(1)">放大</a-button>
        <a-button @click="changeScale(-1)">缩小</a-button>
        <a-button type="primary" :loading="loading" @click="handleConfirm">确认
        </a-button>
      </a-space>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { message } from 'ant-design-vue'
import { uploadPictureUsingPost } from '../utils/mockApi.ts'
// 是否可见
const visible = ref(false)
const cropperRef = ref()

interface Props {
  imageUrl?: string,
  onSuccess: ((data: any) => void) | null
}

const props = defineProps<Props>()
// 打开弹窗
const openModal = () => {
  visible.value = true
}


// 关闭弹窗
const closeModal = () => {
  visible.value = false;

}

const loading = ref<boolean>(false)

const handleConfirm = () => {
  cropperRef.value.getCropBlob((blob: Blob) => {
    const file = new File([blob], "图片", { type: blob.type })

    handleUpload({ file })
  })
}


const handleUpload = async ({ file }: any) => {
  loading.value = true
  try {
    const params: any = props.imageUrl ? { id: props.imageUrl } : {}
    const res = await uploadPictureUsingPost(params, {}, file)
    if (res.data.code === 0 && res.data.data) {
      message.success('图片上传成功')
      if (props.onSuccess) {
        props.onSuccess(res.data.data)
      }
      closeModal();
    } else {
      message.error('图片上传失败，' + res.data.message)
    }
  } catch (error) {
    message.error('图片上传失败')
  } finally {
    loading.value = false
  }
}
// 向左旋转
const rotateLeft = () => {
  cropperRef.value.rotateLeft()
}

// 向右旋转
const rotateRight = () => {
  cropperRef.value.rotateRight()
}

// 缩放
const changeScale = (num: number) => {
  cropperRef.value.changeScale(num)
}


// 暴露函数给父组件
defineExpose({
  openModal
})

</script>

<style>
.image-cropper {
  text-align: center;
}

/* .image-cropper .vue-cropper {
  height: 400px !important;
} */

.vue-cropper {
  height: 400px !important;
}
</style>
