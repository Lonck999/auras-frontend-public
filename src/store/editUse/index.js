import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiGetUnitContent } from '@/api'

export const useEditUse = defineStore('useEditUse', () => {
  const getEditUseDataBox = ref()
  const getEditUseDataBoxB = ref()
  const allEditData = ref(null)
  const errorType = ref(false)

  // 網站內容
  const getUnitContentParam = ref({
    UnitId: null,
    UnitParentId: null,
    UnitContentTypeId: null,
    Keyword: '',
    IsFront: true,
    IsList: false,
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: '',
    IsDesc: true,
  })

  // 網站內容 - 轉移用
  const getUnitContentRouterParam = ref({
    UnitId: null,
    UnitParentId: null,
    UnitContentTypeId: null,
    Keyword: '',
    IsFront: true,
    IsList: false,
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: '',
    IsDesc: true,
  })
  
  // 網站架構
  const getUnitParam = ref({
    UnitId: null,
    UnitParentId: null,
    UnitContentTypeId: null,
    Keyword: '',
    IsFront: true,
    IsList: false,
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: '',
    IsDesc: true,
  })

  const resetParams = () => {
    getUnitContentParam.value = {
      UnitId: null,
      UnitParentId: null,
      UnitContentTypeId: null,
      Keyword: '',
      IsFront: true,
      IsList: false,
      IsPage: false,
      CurrentPage: 1,
      PageSize: 10,
      OrderBy: '',
      IsDesc: true,
    }
  }

  const getUnitContent = async () => {
    try {
      const { data } = await apiGetUnitContent.apiGetUnitContent(
        getUnitContentParam.value
      )
      getEditUseDataBox.value = data.infos
      errorType.value = !data.status
    } catch (error) {}
  }

  const getUnitContentRouter = async () => {
    try {
      const { data } = await apiGetUnitContent.apiGetUnitContent(
        getUnitContentRouterParam.value
      )
      getEditUseDataBoxB.value = data.infos
      errorType.value = !data.status
    } catch (error) {}
  }
  
  const getUnit = async () => {
    try {
      const { data } = await apiGetUnitContent.apiGetUnit(
        getUnitParam.value
      )
      getEditUseDataBox.value = data.infos
      errorType.value = !data.status
    } catch (error) {}
  }

  return {
    getEditUseDataBox,
    getUnitContentParam,
    getUnitContentRouterParam,
    getEditUseDataBoxB,
    getUnitParam,
    allEditData,
    resetParams,
    getUnitContent,
    getUnitContentRouter,
    getUnit
  }
})
