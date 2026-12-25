<template>
  <div class="min-h-screen bg-slate-50">
    <section class="bg-[#0A3B5F] text-white">
      <div class="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-16">
        <div class="max-w-3xl">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-[#7dd3fc]">
            Media Gallery
          </p>
          <h1 class="mt-4 text-4xl font-black sm:text-5xl">
            A closer look at our work in photos and videos
          </h1>
          <p class="mt-6 text-lg text-slate-200">
            Explore moments from our programs, community outreach, and impact stories.
            Switch between photo and video collections to view or watch the latest highlights.
          </p>
        </div>

        <div class="mt-8 flex flex-wrap gap-3">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            class="rounded-full border px-5 py-2.5 text-sm font-semibold transition-all"
            :class="activeTab === tab.id
              ? 'border-[#32B9E8] bg-[#32B9E8] text-[#06283f] shadow-lg'
              : 'border-white/30 bg-white/10 text-white hover:bg-white/20'"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
      <div v-if="activeTab === 'photos'" class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <button
          v-for="item in photos"
          :key="item.title"
          type="button"
          class="group overflow-hidden bg-white text-left shadow-sm transition-transform hover:-translate-y-1"
          @click="openMedia(item, 'photo')"
        >
          <img :src="item.image" :alt="item.title" class="h-72 w-full object-cover" />
          <div v-if="item.title || item.description" class="p-4">
            <h2 v-if="item.title" class="text-lg font-bold text-slate-900">{{ item.title }}</h2>
            <p v-if="item.description" class="mt-2 text-sm leading-6 text-slate-600">{{ item.description }}</p>
          </div>
        </button>
      </div>

      <div v-else class="grid gap-4 lg:grid-cols-2">
        <button
          v-for="item in videos"
          :key="item.title"
          type="button"
          class="group overflow-hidden bg-white text-left shadow-sm transition-transform hover:-translate-y-1"
          @click="openMedia(item, 'video')"
        >
          <div class="aspect-video bg-slate-950">
            <iframe
              :src="item.url"
              :title="item.title"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
              class="h-full w-full"
            />
          </div>
          <div v-if="item.title || item.description" class="p-4">
            <h2 v-if="item.title" class="text-lg font-bold text-slate-900">{{ item.title }}</h2>
            <p v-if="item.description" class="mt-2 text-sm leading-6 text-slate-600">{{ item.description }}</p>
          </div>
        </button>
      </div>
    </section>

    <div
      v-if="selectedMedia"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 px-4 py-6"
      @click.self="closeMedia"
    >
      <div class="relative w-full max-w-5xl rounded-none bg-white shadow-2xl">
        <button
          type="button"
          class="absolute right-3 top-3 z-10 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-slate-800"
          @click="closeMedia"
        >
          Close
        </button>

        <div v-if="selectedMedia.type === 'photo'" class="bg-black">
          <img :src="selectedMedia.image" :alt="selectedMedia.title" class="max-h-[80vh] w-full object-contain" />
        </div>

        <div v-else class="aspect-video bg-black">
          <iframe
            :src="selectedMedia.url"
            :title="selectedMedia.title"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            class="h-full w-full"
          />
        </div>

        <div v-if="selectedMedia.title || selectedMedia.description" class="border-t border-slate-200 bg-white p-4">
          <h3 v-if="selectedMedia.title" class="text-lg font-bold text-slate-900">{{ selectedMedia.title }}</h3>
          <p v-if="selectedMedia.description" class="mt-2 text-sm leading-6 text-slate-600">{{ selectedMedia.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { galleryItems } from '@/data/content'

const tabs = [
  { id: 'photos', label: 'View Photos' },
  { id: 'videos', label: 'Watch Videos' },
]

const activeTab = ref('photos')
const selectedMedia = ref(null)

const openMedia = (item, type) => {
  selectedMedia.value = { ...item, type }
}

const closeMedia = () => {
  selectedMedia.value = null
}

const photos = ref([
   {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604242/26_celebration_12_geqhna.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604355/sport_day_1_u4ymba.jpg',
  },
   {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604354/sport_day_28_xbaslm.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604347/sport_day_16_hbrv4i.jpg',
  },
  {
    
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604349/sport_day_19_ej3vjn.jpg',
  },
  {
    
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604339/26_celebration_17_tegbvw.jpg',
  },
  {
        image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604321/26_celebration_8_dkc999.jpg',
  },
  {
       image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604316/26_celebration_3_y6vdhh.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604319/26_celebration_5_wyavfj.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604314/26_celebration_2_fysqyd.jpg',
  },
  {
   
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604310/community_metting_1_nunuan.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057226/sport_35_xyhsdu.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057202/sport_31_jxafjt.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057195/sport_30_mso3vu.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057172/sport_25_hcb8rq.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057053/sport_8_ev13iq.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056929/community-development_37_eyxfot.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056910/community-development_20_msbeym.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053376/banner1_vmdxow.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053375/banner5_pk3nxc.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056960/community-development_33_zacleg.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057170/sport_26_xdu3lh.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057164/sport_21_adfmcq.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057063/sport_9_vfe5w4.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056926/community-development_27_x7mccz.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057209/sport_34_jxvgu7.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057229/sport_37_czhwrf.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057195/sport_30_mso3vu.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604237/26_celebration_3_et2ezi.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784378020/banners8_d4idi7.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057172/sport_25_hcb8rq.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057177/sport_27_fzlrpy.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057184/sport_28_kc3nst.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057087/sport_12_nmnkbn.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056903/community-development_18_mbnyox.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056908/community-development_19_yn5tl0.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056926/community-development_27_x7mccz.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056960/community-development_33_zacleg.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057063/sport_9_vfe5w4.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604239/community_metting_1_mypsfj.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604241/26_celebration_6_lm7qzx.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968407/IMG_1304.JPG_xselba.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968409/IMG_1312.JPG_w4hotq.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968408/IMG_1324.JPG_bthsuu.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968410/IMG_1346.JPG_dwjkol.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968411/IMG_1347.JPG_jpeh1r.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968411/IMG_1349.JPG_x16znd.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968418/IMG_1354.JPG_kbdv3x.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968421/IMG_1355.JPG_hu4eau.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968425/IMG_1356.JPG_sfiwe7.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968420/IMG_1361.JPG_dtfksu.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968421/IMG_1362.JPG_asubmm.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968421/IMG_1365.JPG_u7hdpj.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968430/IMG_1369.JPG_ibigik.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968429/IMG_1374.JPG_qgsrkt.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968433/IMG_1379.JPG_ilf9zg.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968437/IMG_1381.JPG_t32lht.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968435/IMG_1382.JPG_zim7ay.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968446/IMG_1384.JPG_rixkxd.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968443/IMG_1392.JPG_fmmsr4.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968450/IMG_1393.JPG_cw55ul.jpg',
  },
  {
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968445/IMG_1397.JPG_tdngls.jpg',
  },
])

const videos = ref([
  // {
  //   title: 'Impact highlights',
  //   description: 'A quick look at our recent community work.',
  //   url: 'https://res.cloudinary.com/enlxs7ct/video/upload/v1785607028/Sports_Thriller_hhtetb.mp4',
  // },
  // {
  //   title: 'Behind the scenes',
  //   description: '',
  //   url: 'https://www.youtube.com/embed/aqz-KE-bpKQ',
  // },
  // {
  //   title: 'Program overview',
  //   description: '',
  //   url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  // },
  // {
  //   title: 'Community voices',
  //   description: '',
  //   url: 'https://www.youtube.com/embed/9bZkp7q19f0',
  // },
  // {
  //   title: 'Volunteer journey',
  //   description: '',
  //   url: 'https://www.youtube.com/embed/2Vv-BfVoq4g',
  // },
  // {
  //   title: 'Stories of change',
  //   description: '',
  //   url: 'https://www.youtube.com/embed/kJQP7kiw5Fk',
  // },
])

watch(
  galleryItems,
  (items) => {
    photos.value.splice(0, photos.value.length, ...items.filter((item) => item.mediaType !== 'video'))
    videos.value.splice(0, videos.value.length, ...items.filter((item) => item.mediaType === 'video'))
  },
  { immediate: true, deep: true }
)
</script>
