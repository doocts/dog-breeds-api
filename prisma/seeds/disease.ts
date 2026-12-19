import { seedMaster } from "./seed-master";

export const diseases = [
  // ── Musculoskeletal ─────────────────────────────────────
  {
    slug: "hip-dysplasia",
    nameEn: "Hip Dysplasia",
    nameJa: "股関節形成不全",
    kana: "コカンセツケイセイフゼン",
    descriptionEn:
      "A developmental condition where the hip joint fails to form properly, leading to joint laxity, pain, and progressive osteoarthritis. Common in large and giant breeds.",
    descriptionJa:
      "股関節の骨頭と臼蓋の適合が不良なため、関節が不安定になり疼痛や進行性の変形性関節炎を引き起こす発育性疾患。大型・超大型犬に多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/hip-dysplasia/",
    sourceTitleEn: "Hip Dysplasia in Dogs",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/hip-dysplasia",
    sourceTitleJa: "股関節形成不全",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "elbow-dysplasia",
    nameEn: "Elbow Dysplasia",
    nameJa: "肘関節形成不全",
    kana: "チュウカンセツケイセイフゼン",
    descriptionEn:
      "A group of developmental conditions affecting the elbow joint, including fragmented coronoid process and osteochondrosis, causing lameness and arthritis. Affects large breeds.",
    descriptionJa:
      "肘関節の発育異常を総称した疾患群で、剥離性骨軟骨症や肘突起の遊離骨片などが含まれ、跛行や関節炎を引き起こす。大型犬に多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/canine-elbow-dysplasia/",
    sourceTitleEn: "Canine Elbow Dysplasia",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
  },
  {
    slug: "patellar-luxation",
    nameEn: "Patellar Luxation",
    nameJa: "膝蓋骨脱臼",
    kana: "シツガイコツダッキュウ",
    descriptionEn:
      "A condition in which the kneecap repeatedly slips out of its normal position, causing intermittent lameness and potential long-term joint damage. More prevalent in small breeds.",
    descriptionJa:
      "膝蓋骨が正常な位置からずれて脱臼を繰り返す疾患で、間欠性跛行や長期的な関節障害を引き起こす。小型犬に多く見られる。",
    sourceUrlEn: "https://www.acvs.org/small-animal/patellar-luxations/",
    sourceTitleEn: "Patellar Luxation (Dislocating Kneecap) in Dogs",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/patellar-luxation",
    sourceTitleJa: "膝蓋骨脱臼",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "osteochondrosis",
    nameEn: "Osteochondrosis",
    nameJa: "骨軟骨症",
    kana: "コツナンコツショウ",
    descriptionEn:
      "A disturbance in normal endochondral ossification causing abnormal cartilage development in joints, leading to pain and lameness. Commonly affects shoulders, elbows, and hocks.",
    descriptionJa:
      "軟骨内骨化の障害により関節軟骨が異常発育する疾患で、疼痛や跛行を招く。肩・肘・飛節などに多く発生する。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/musculoskeletal-system/arthropathies-and-related-disorders-in-small-animals/osteochondrosis-in-dogs",
    sourceTitleEn: "Osteochondrosis in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "legg-calve-perthes-disease",
    nameEn: "Legg-Calvé-Perthes Disease",
    nameJa: "レッグ・カルベ・ペルテス病",
    kana: "レッグ・カルベ・ペルテスビョウ",
    descriptionEn:
      "A condition in which the blood supply to the femoral head is disrupted, causing the bone to degenerate and collapse, leading to hip pain and lameness. Most common in young small and toy breeds.",
    descriptionJa:
      "大腿骨頭への血流が途絶えて骨が壊死・変形し、股関節の痛みや跛行を引き起こす疾患。若齢の小型犬・超小型犬に多い。",
    sourceUrlEn:
      "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/avascular-necrosis-femoral-head-legg-calve-perthes-disease-dogs",
    sourceTitleEn: "Avascular necrosis of the femoral head (Legg-Calvé-Perthes Disease) in dogs",
    sourceSiteNameEn: "Cornell University College of Veterinary Medicine",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/legg-perthes-disease",
    sourceTitleJa: "大腿骨頭壊死症",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "arthritis",
    nameEn: "Arthritis",
    nameJa: "関節炎",
    kana: "カンセツエン",
    descriptionEn:
      "Inflammation of one or more joints, most often degenerative osteoarthritis, causing pain, stiffness, and reduced mobility. Common in older dogs and those with prior joint disease or excess weight.",
    descriptionJa:
      "関節に炎症が生じる状態で、多くは変性性の変形性関節症であり、痛みやこわばり、運動能力の低下を招く。高齢犬や関節疾患の既往がある犬、肥満の犬に多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/osteoarthritis-in-dogs/",
    sourceTitleEn: "Osteoarthritis in Dogs",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/arthritis",
    sourceTitleJa: "関節炎",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "joint-disease",
    nameEn: "Joint Disease",
    nameJa: "関節疾患",
    kana: "カンセツシッカン",
    descriptionEn:
      "A general term for disorders affecting the joints, including developmental malformations, ligament injuries, luxations, and arthritis, which typically cause pain, lameness, and reduced range of motion.",
    descriptionJa:
      "関節に生じる疾患の総称で、発育異常、靭帯損傷、脱臼、関節炎などを含み、一般に痛みや跛行、可動域の低下を引き起こす。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/bone-joint-and-muscle-disorders-of-dogs/overview-of-musculoskeletal-disorders-and-diseases-in-dogs",
    sourceTitleEn: "Overview of Musculoskeletal Disorders and Diseases in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/4663.html",
    sourceTitleJa: "犬の関節炎とは？ 症状や治療法を解説",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "cranial-cruciate-ligament-rupture",
    nameEn: "Cranial Cruciate Ligament Rupture",
    nameJa: "前十字靭帯断裂",
    kana: "ゼンジュウジジンタイダンレツ",
    descriptionEn:
      "A partial or complete tear of the cranial cruciate ligament in the knee, making the joint unstable and causing hind-limb lameness and secondary arthritis. Often seen in medium and large breeds.",
    descriptionJa:
      "膝関節の前十字靭帯が部分的または完全に断裂し、関節が不安定になって後肢の跛行や二次的な関節炎を招く疾患。中型・大型犬に多くみられる。",
    sourceUrlEn: "https://www.acvs.org/small-animal/cranial-cruciate-ligament-disease/",
    sourceTitleEn: "Cranial Cruciate Ligament Disease (CCL)",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/cclr",
    sourceTitleJa: "前十字靭帯断裂",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "shoulder-luxation",
    nameEn: "Shoulder Luxation",
    nameJa: "肩関節脱臼",
    kana: "カタカンセツダッキュウ",
    descriptionEn:
      "Displacement of the humeral head from the shoulder joint, either congenital or caused by trauma, resulting in forelimb lameness and pain. Congenital cases mainly occur in toy and small breeds.",
    descriptionJa:
      "上腕骨頭が肩関節から外れる状態で、先天性または外傷性に起こり、前肢の跛行や痛みを生じる。先天性のものは主に超小型犬・小型犬にみられる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/musculoskeletal-system/congenital-and-inherited-anomalies-of-the-musculoskeletal-system/congenital-and-inherited-anomalies-of-the-musculoskeletal-system-in-dogs-and-cats",
    sourceTitleEn:
      "Congenital and Inherited Anomalies of the Musculoskeletal System in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "craniomandibular-osteopathy",
    nameEn: "Craniomandibular Osteopathy",
    nameJa: "頭蓋下顎骨症",
    kana: "トウガイカガクコツショウ",
    descriptionEn:
      "A non-cancerous proliferation of bone affecting the lower jaw and skull in growing puppies, causing jaw pain and difficulty opening the mouth or eating. Most often seen in West Highland White and other terriers.",
    descriptionJa:
      "成長期の子犬で下顎骨や頭蓋骨に非腫瘍性の骨増殖が起こり、顎の痛みや開口・採食の困難を引き起こす疾患。ウエスト・ハイランド・ホワイト・テリアなどのテリア種に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/musculoskeletal-system/osteopathies-in-small-animals/developmental-osteopathies-in-dogs-and-cats",
    sourceTitleEn: "Developmental Osteopathies in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "chondrodysplasia",
    nameEn: "Chondrodysplasia",
    nameJa: "軟骨異形成症",
    kana: "ナンコツイケイセイショウ",
    descriptionEn:
      "An inherited disorder of cartilage and bone development that disrupts normal growth of the long bones, resulting in disproportionately short limbs. It is a defining trait in some short-legged breeds.",
    descriptionJa:
      "軟骨と骨の発育に関わる遺伝性疾患で、長骨の正常な成長が妨げられ、体に比べて四肢が短くなる。一部の短足犬種では犬種の特徴となっている。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/musculoskeletal-system/congenital-and-inherited-anomalies-of-the-musculoskeletal-system/congenital-and-inherited-anomalies-of-the-musculoskeletal-system-in-dogs-and-cats",
    sourceTitleEn:
      "Congenital and Inherited Anomalies of the Musculoskeletal System in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "panosteitis",
    nameEn: "Panosteitis",
    nameJa: "汎骨炎",
    kana: "ハンコツエン",
    descriptionEn:
      "A self-limiting inflammatory condition of the long bones in young, growing dogs, causing intermittent lameness that may shift from leg to leg. Most common in large and giant breeds.",
    descriptionJa:
      "成長期の若い犬の長骨に起こる自然治癒性の炎症性疾患で、肢を移りながら断続的な跛行を引き起こす。大型・超大型犬に多い。",
    sourceUrlEn:
      "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/panosteitis-dogs",
    sourceTitleEn: "Panosteitis in dogs",
    sourceSiteNameEn: "Cornell University College of Veterinary Medicine",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/panosteitis",
    sourceTitleJa: "汎骨炎",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "hypertrophic-osteodystrophy",
    nameEn: "Hypertrophic Osteodystrophy",
    nameJa: "肥大性骨異栄養症",
    kana: "ヒダイセイコツイエイヨウショウ",
    descriptionEn:
      "A developmental bone disease of rapidly growing puppies that causes painful swelling near the growth plates of the long bones, often with fever and lethargy. Affects large and giant breeds.",
    descriptionJa:
      "急速に成長する子犬の長骨の成長板付近に痛みを伴う腫脹が生じる発育性の骨疾患で、発熱や元気消失を伴うことが多い。大型・超大型犬にみられる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/musculoskeletal-system/osteopathies-in-small-animals/developmental-osteopathies-in-dogs-and-cats",
    sourceTitleEn: "Developmental Osteopathies in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "bone-fractures",
    nameEn: "Bone Fractures",
    nameJa: "骨折",
    kana: "コッセツ",
    descriptionEn:
      "A break or crack in a bone, usually caused by trauma such as falls or road accidents, resulting in pain, swelling, and loss of function of the affected limb. Toy breeds with fine limb bones are prone to fractures.",
    descriptionJa:
      "落下や交通事故などの外傷によって骨が折れたりひびが入ったりする状態で、患部の痛みや腫れ、肢の機能喪失を生じる。四肢の骨が細い超小型犬で起こりやすい。",
    sourceUrlEn: "https://www.acvs.org/small-animal/fractured-limbs/",
    sourceTitleEn: "Fractured Limbs",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/fracture",
    sourceTitleJa: "骨折",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "pituitary-dwarfism",
    nameEn: "Pituitary Dwarfism",
    nameJa: "下垂体性小人症",
    kana: "カスイタイセイコビトショウ",
    descriptionEn:
      "An inherited deficiency of growth hormone from the pituitary gland, causing stunted but proportionate growth, retained puppy coat, hair loss, and other hormonal problems. Best known in German Shepherd Dogs.",
    descriptionJa:
      "下垂体からの成長ホルモンが遺伝的に不足し、体型の釣り合いは保たれたまま成長が止まり、子犬の被毛の残存や脱毛、その他のホルモン異常を伴う疾患。ジャーマン・シェパード・ドッグでよく知られる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/endocrine-system/the-pituitary-gland/juvenile-onset-panhypopituitarism-in-dogs",
    sourceTitleEn: "Juvenile-Onset Panhypopituitarism in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "masticatory-muscle-myositis",
    nameEn: "Masticatory Muscle Myositis",
    nameJa: "咀嚼筋炎",
    kana: "ソシャクキンエン",
    descriptionEn:
      "An immune-mediated inflammation of the chewing muscles, causing jaw pain, difficulty opening the mouth, and eventual muscle wasting over the head. Tends to affect medium and large breeds.",
    descriptionJa:
      "咀嚼筋に免疫介在性の炎症が起こり、顎の痛みや開口障害を生じ、やがて頭部の筋肉が萎縮する疾患。中型・大型犬に多い傾向がある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/musculoskeletal-system/myopathies-in-dogs-and-cats/masticatory-myositis-in-dogs-and-cats",
    sourceTitleEn: "Masticatory Myositis in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "persistent-fontanelle",
    nameEn: "Persistent Fontanelle",
    nameJa: "泉門開存",
    kana: "センモンカイゾン",
    descriptionEn:
      "A condition in which the soft spot between the skull bones fails to close after puppyhood, leaving the brain less protected. Common in toy breeds and sometimes associated with hydrocephalus.",
    descriptionJa:
      "子犬期を過ぎても頭蓋骨の継ぎ目にある泉門が閉じずに残り、脳の保護が弱くなる状態。超小型犬に多く、水頭症を伴うこともある。",
  },
  {
    slug: "dermoid-sinus",
    nameEn: "Dermoid Sinus",
    nameJa: "類皮洞",
    kana: "ルイヒドウ",
    descriptionEn:
      "A congenital tube-like defect connecting the skin along the back to deeper tissues, sometimes reaching the spinal cord, which can become infected and cause neurological signs. Best known in Rhodesian Ridgebacks.",
    descriptionJa:
      "背中の皮膚から深部組織へ管状につながる先天性の異常で、脊髄に達することもあり、感染すると神経症状を引き起こす。ローデシアン・リッジバックでよく知られる。",
    sourceUrlEn: "https://www.acvs.org/small-animal/dermoid-sinus/",
    sourceTitleEn: "Dermoid Sinus",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
  },
  // ── Neurological ────────────────────────────────────────
  {
    slug: "intervertebral-disc-disease",
    nameEn: "Intervertebral Disc Disease",
    nameJa: "椎間板ヘルニア",
    kana: "ツイカンバンヘルニア",
    descriptionEn:
      "Degeneration and herniation of spinal discs compressing the spinal cord or nerves, causing pain, weakness, and potentially paralysis. Common in chondrodystrophic breeds.",
    descriptionJa:
      "椎間板が変性・脱出して脊髄や神経を圧迫する疾患。疼痛、筋力低下、重篤例では麻痺を引き起こす。軟骨異栄養性犬種に多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/intervertebral-disc-disease/",
    sourceTitleEn: "Intervertebral Disc Disease",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/ivdd",
    sourceTitleJa: "椎間板ヘルニア",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "epilepsy",
    nameEn: "Epilepsy",
    nameJa: "てんかん",
    kana: "テンカン",
    descriptionEn:
      "A brain disorder characterized by recurrent seizures, which may be idiopathic (often inherited) or caused by underlying brain disease. Idiopathic epilepsy typically begins in young adult dogs and is predisposed in many breeds.",
    descriptionJa:
      "発作を繰り返す脳の疾患で、原因不明（遺伝性が多い）の特発性と、脳の病変による構造的なものがある。特発性てんかんは若い成犬で発症することが多く、多くの犬種に素因がある。",
    sourceUrlEn:
      "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/idiopathic-epilepsy-dogs",
    sourceTitleEn: "Idiopathic epilepsy in dogs",
    sourceSiteNameEn: "Cornell University College of Veterinary Medicine",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/epilepsy",
    sourceTitleJa: "てんかん",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "degenerative-myelopathy",
    nameEn: "Degenerative Myelopathy",
    nameJa: "変性性脊髄症",
    kana: "ヘンセイセイセキズイショウ",
    descriptionEn:
      "A progressive, inherited degeneration of the spinal cord in older dogs, causing painless hind-limb weakness and incoordination that advances to paralysis. Notable in German Shepherd Dogs and Pembroke Welsh Corgis.",
    descriptionJa:
      "高齢犬で脊髄が進行性に変性する遺伝性疾患で、痛みを伴わない後肢の脱力やふらつきから始まり、やがて麻痺に至る。ジャーマン・シェパード・ドッグやウェルシュ・コーギー・ペンブロークで知られる。",
    sourceUrlEn:
      "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/degenerative-myelopathy",
    sourceTitleEn: "Degenerative myelopathy",
    sourceSiteNameEn: "Cornell University College of Veterinary Medicine",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/degenerative-myelopathy",
    sourceTitleJa: "変性性脊髄症（DM）",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "hydrocephalus",
    nameEn: "Hydrocephalus",
    nameJa: "水頭症",
    kana: "スイトウショウ",
    descriptionEn:
      "An abnormal accumulation of cerebrospinal fluid within the brain, raising pressure and causing a domed head, behavioral changes, visual problems, or seizures. Most common in toy and brachycephalic breeds.",
    descriptionJa:
      "脳内に脳脊髄液が過剰に貯留して脳圧が高まり、ドーム状の頭部、行動異常、視覚障害、発作などを引き起こす疾患。超小型犬や短頭種に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/congenital-and-inherited-anomalies-of-the-nervous-system-in-small-animals/congenital-and-inherited-cerebral-disorders-in-small-animals",
    sourceTitleEn: "Congenital and Inherited Cerebral Disorders in Small Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/hydrocephalus",
    sourceTitleJa: "水頭症",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "syringomyelia",
    nameEn: "Syringomyelia",
    nameJa: "脊髄空洞症",
    kana: "セキズイクウドウショウ",
    descriptionEn:
      "A condition in which fluid-filled cavities form within the spinal cord, often secondary to a skull malformation, causing neck pain, phantom scratching, and weakness. Best known in Cavalier King Charles Spaniels.",
    descriptionJa:
      "脊髄内に液体の貯留した空洞が形成される疾患で、多くは頭蓋骨の形成異常に続発し、首の痛みや空を掻く動作、脱力を引き起こす。キャバリア・キング・チャールズ・スパニエルでよく知られる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/congenital-and-inherited-anomalies-of-the-nervous-system-in-small-animals/congenital-and-inherited-spinal-cord-disorders-in-dogs-and-cats",
    sourceTitleEn: "Congenital and Inherited Spinal Cord Disorders in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "cerebellar-abiotrophy",
    nameEn: "Cerebellar Abiotrophy",
    nameJa: "小脳アビオトロフィー（小脳変性症）",
    kana: "ショウノウアビオトロフィー",
    descriptionEn:
      "An inherited, progressive degeneration of the neurons in the cerebellum after birth, causing worsening incoordination, wide-based stance, and head tremors. Reported in a number of breeds.",
    descriptionJa:
      "出生後に小脳の神経細胞が進行性に変性する遺伝性疾患で、悪化していく運動失調や開脚姿勢、頭部の震えを生じる。多くの犬種で報告されている。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/congenital-and-inherited-anomalies-of-the-nervous-system-in-small-animals/congenital-and-inherited-cerebellar-disorders-in-dogs-and-cats",
    sourceTitleEn: "Congenital and Inherited Cerebellar Disorders in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "cerebellar-hypoplasia",
    nameEn: "Cerebellar Hypoplasia",
    nameJa: "小脳低形成",
    kana: "ショウノウテイケイセイ",
    descriptionEn:
      "Incomplete development of the cerebellum present from birth, causing non-progressive incoordination and tremors that become apparent when puppies begin to walk.",
    descriptionJa:
      "生まれつき小脳が十分に発達していない状態で、子犬が歩き始める頃から非進行性の運動失調や震えがみられる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/congenital-and-inherited-anomalies-of-the-nervous-system-in-small-animals/congenital-and-inherited-cerebellar-disorders-in-dogs-and-cats",
    sourceTitleEn: "Congenital and Inherited Cerebellar Disorders in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "neuronal-ceroid-lipofuscinosis",
    nameEn: "Neuronal Ceroid Lipofuscinosis",
    nameJa: "神経セロイドリポフスチン症",
    kana: "シンケイセロイドリポフスチンショウ",
    descriptionEn:
      "A group of inherited storage diseases in which fatty pigment accumulates in nerve cells, causing progressive vision loss, behavioral changes, incoordination, and seizures. Reported in several breeds.",
    descriptionJa:
      "神経細胞内に脂質色素が蓄積する遺伝性の蓄積病の一群で、進行性の視力低下、行動の変化、運動失調、発作を引き起こす。複数の犬種で報告されている。",
    sourceUrlEn: "https://ofa.org/neuronal-ceroid-lipofuscinosis/",
    sourceTitleEn: "Neuronal Ceroid Lipofuscinosis",
    sourceSiteNameEn: "Orthopedic Foundation for Animals",
    sourceUrlJa: "https://jvma-vet.jp/mag/06711/c2.pdf",
    sourceTitleJa: "初期の臨床症状として視覚障害を呈した神経セロイドリポフスチン症のチワワの1例",
    sourceSiteNameJa: "日本獣医師会雑誌",
  },
  {
    slug: "polyneuropathy",
    nameEn: "Polyneuropathy",
    nameJa: "多発性神経障害",
    kana: "タハツセイシンケイショウガイ",
    descriptionEn:
      "A general term for disorders affecting multiple peripheral nerves at once, from inherited, metabolic, immune, or other causes, leading to weakness, reduced reflexes, and muscle wasting.",
    descriptionJa:
      "複数の末梢神経が同時に障害される疾患の総称で、遺伝性、代謝性、免疫介在性などさまざまな原因により、脱力や反射の低下、筋萎縮を招く。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/congenital-and-inherited-anomalies-of-the-nervous-system-in-small-animals/congenital-and-inherited-neuromuscular-disorders-in-dogs-and-cats",
    sourceTitleEn: "Congenital and Inherited Neuromuscular Disorders in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "acral-mutilation-syndrome",
    nameEn: "Acral Mutilation Syndrome",
    nameJa: "肢端切断症候群",
    kana: "シタンセツダンショウコウグン",
    descriptionEn:
      "An inherited sensory neuropathy in which puppies lose pain sensation in the paws and lick or chew their own toes, causing severe self-inflicted injury. Reported mainly in pointers and some spaniels.",
    descriptionJa:
      "肢端の痛覚が失われる遺伝性の感覚神経障害で、子犬が自分の足先を舐めたり噛んだりして重度の自傷を起こす。主にポインター系や一部のスパニエル系で報告されている。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/congenital-and-inherited-anomalies-of-the-nervous-system-in-small-animals/congenital-and-inherited-neuromuscular-disorders-in-dogs-and-cats",
    sourceTitleEn: "Congenital and Inherited Neuromuscular Disorders in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "laryngeal-paralysis",
    nameEn: "Laryngeal Paralysis",
    nameJa: "喉頭麻痺",
    kana: "コウトウマヒ",
    descriptionEn:
      "Failure of the laryngeal cartilages to open properly during breathing, causing noisy breathing, voice change, exercise intolerance, and breathing distress. Common in older large breeds such as Labrador Retrievers.",
    descriptionJa:
      "呼吸時に喉頭の軟骨が十分に開かなくなる状態で、呼吸音の異常や声の変化、運動不耐性、呼吸困難を引き起こす。ラブラドール・レトリーバーなど高齢の大型犬に多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/laryngeal-paralysis/",
    sourceTitleEn: "Laryngeal Paralysis",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
  },
  {
    slug: "exercise-induced-collapse",
    nameEn: "Exercise-Induced Collapse",
    nameJa: "運動誘発性虚脱",
    kana: "ウンドウユウハツセイキョダツ",
    descriptionEn:
      "An inherited neuromuscular disorder in which otherwise healthy dogs develop hind-limb weakness and collapse after a few minutes of intense exercise, usually recovering with rest. Best known in Labrador Retrievers.",
    descriptionJa:
      "普段は健康な犬が数分間の激しい運動の後に後肢の脱力や虚脱を起こし、通常は安静で回復する遺伝性の神経筋疾患。ラブラドール・レトリーバーでよく知られる。",
    sourceUrlEn: "https://ofa.org/exercise-induced-collapse/",
    sourceTitleEn: "Exercise Induced Collapse (EIC)",
    sourceSiteNameEn: "Orthopedic Foundation for Animals",
  },
  {
    slug: "wobbler-syndrome",
    nameEn: "Wobbler Syndrome",
    nameJa: "ウォブラー症候群",
    kana: "ウォブラーショウコウグン",
    descriptionEn:
      "Compression of the spinal cord in the neck due to vertebral malformation or disc disease, causing a wobbly gait, neck pain, and weakness in all four limbs. Common in Doberman Pinschers and Great Danes.",
    descriptionJa:
      "頸椎の形成異常や椎間板疾患によって首の部分の脊髄が圧迫され、ふらつき歩行や首の痛み、四肢の脱力を引き起こす疾患。ドーベルマンやグレート・デーンに多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/diseases-of-the-spinal-column-and-cord/degenerative-diseases-of-the-spinal-column-and-cord-in-animals",
    sourceTitleEn: "Degenerative Diseases of the Spinal Column and Cord in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "vestibular-disease",
    nameEn: "Vestibular Disease",
    nameJa: "前庭疾患",
    kana: "ゼンテイシッカン",
    descriptionEn:
      "A disorder of the vestibular system that controls balance, causing head tilt, loss of balance, circling, and abnormal eye movements. The idiopathic form is common in older dogs and often improves on its own.",
    descriptionJa:
      "平衡感覚を司る前庭系の障害で、斜頸、ふらつき、旋回、眼振などを引き起こす。特発性のものは高齢犬に多く、自然に改善することが多い。",
    sourceUrlEn: "https://vcahospitals.com/know-your-pet/vestibular-disease-in-dogs",
    sourceTitleEn: "Vestibular Disease in Dogs: Symptoms & Treatment",
    sourceSiteNameEn: "VCA Animal Hospitals",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/vestibular-disease",
    sourceTitleJa: "前庭障害",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "necrotizing-meningoencephalitis",
    nameEn: "Necrotizing Meningoencephalitis",
    nameJa: "壊死性髄膜脳炎",
    kana: "エシセイズイマクノウエン",
    descriptionEn:
      "A severe, progressive inflammatory disease that destroys brain tissue, causing seizures, behavioral changes, circling, and blindness. Best known in Pugs and also seen in other small breeds.",
    descriptionJa:
      "脳組織が壊死する重度の進行性炎症性疾患で、発作や行動の変化、旋回、失明などを引き起こす。パグでよく知られ、その他の小型犬種でもみられる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/meningitis-encephalitis-and-encephalomyelitis/meningitis-encephalitis-and-encephalomyelitis-in-animals",
    sourceTitleEn: "Meningitis, Encephalitis, and Encephalomyelitis in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "myasthenia-gravis",
    nameEn: "Myasthenia Gravis",
    nameJa: "重症筋無力症",
    kana: "ジュウショウキンムリョクショウ",
    descriptionEn:
      "A disorder of nerve-to-muscle transmission, usually immune-mediated, causing muscle weakness that worsens with exercise and often an enlarged esophagus with regurgitation.",
    descriptionJa:
      "神経から筋肉への伝達が障害される疾患で、多くは免疫介在性であり、運動で悪化する筋力低下を生じ、巨大食道症による吐出を伴うことが多い。",
    sourceUrlEn:
      "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/myasthenia-gravis",
    sourceTitleEn: "Myasthenia gravis",
    sourceSiteNameEn: "Cornell University College of Veterinary Medicine",
  },
  {
    slug: "neuroaxonal-dystrophy",
    nameEn: "Neuroaxonal Dystrophy",
    nameJa: "神経軸索ジストロフィー",
    kana: "シンケイジクサクジストロフィー",
    descriptionEn:
      "An inherited degenerative disorder in which swellings form along nerve fibers in the brain and spinal cord, causing progressive incoordination and other neurological signs. Reported in a few breeds, including Rottweilers and Papillons.",
    descriptionJa:
      "脳や脊髄の神経線維に腫大が生じる遺伝性の変性疾患で、進行性の運動失調などの神経症状を引き起こす。ロットワイラーやパピヨンなど一部の犬種で報告されている。",
    sourceUrlEn: "https://ofa.org/neuroaxonal-dystrophy-nad1/",
    sourceTitleEn: "Neuroaxonal Dystrophy (NAD1)",
    sourceSiteNameEn: "Orthopedic Foundation for Animals",
  },
  {
    slug: "globoid-cell-leukodystrophy",
    nameEn: "Globoid Cell Leukodystrophy",
    nameJa: "グロボイド細胞白質ジストロフィー（クラッベ病）",
    kana: "グロボイドサイボウハクシツジストロフィー",
    descriptionEn:
      "An inherited enzyme deficiency that destroys the myelin of the nervous system, causing progressive weakness, incoordination, and tremors in young dogs. Reported mainly in West Highland White and Cairn Terriers.",
    descriptionJa:
      "酵素の遺伝的欠損により神経系の髄鞘が破壊され、若い犬で進行性の脱力や運動失調、震えを引き起こす疾患。主にウエスト・ハイランド・ホワイト・テリアやケアーン・テリアで報告されている。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/congenital-and-inherited-anomalies-of-the-nervous-system-in-small-animals/congenital-and-inherited-generalized-disorders-that-affect-the-nervous-system-in-dogs-and-cats",
    sourceTitleEn:
      "Congenital and Inherited Generalized Disorders That Affect the Nervous System in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "l-2-hydroxyglutaric-aciduria",
    nameEn: "L-2-Hydroxyglutaric Aciduria",
    nameJa: "L-2-ヒドロキシグルタル酸尿症",
    kana: "エルツーヒドロキシグルタルサンニョウショウ",
    descriptionEn:
      "An inherited metabolic disorder in which L-2-hydroxyglutaric acid builds up and damages the brain, causing seizures, tremors, incoordination, and behavioral changes. Best known in Staffordshire Bull Terriers.",
    descriptionJa:
      "L-2-ヒドロキシグルタル酸が体内に蓄積して脳を障害する遺伝性代謝疾患で、発作、震え、運動失調、行動の変化を引き起こす。スタッフォードシャー・ブル・テリアでよく知られる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/congenital-and-inherited-anomalies-of-the-nervous-system-in-small-animals/congenital-and-inherited-generalized-disorders-that-affect-the-nervous-system-in-dogs-and-cats",
    sourceTitleEn:
      "Congenital and Inherited Generalized Disorders That Affect the Nervous System in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "hypomyelination",
    nameEn: "Hypomyelination",
    nameJa: "髄鞘形成不全",
    kana: "ズイショウケイセイフゼン",
    descriptionEn:
      "A congenital condition in which the protective myelin sheath around nerve fibers is insufficiently formed, causing generalized body tremors in young puppies that may improve with age in some breeds.",
    descriptionJa:
      "神経線維を覆う髄鞘が十分に形成されない先天性疾患で、幼い子犬に全身の震えを生じ、犬種によっては成長とともに改善することがある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/myelin-disorders/myelin-disorders-in-animals",
    sourceTitleEn: "Myelin Disorders in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "spinal-dysraphism",
    nameEn: "Spinal Dysraphism",
    nameJa: "脊髄形成異常",
    kana: "セキズイケイセイイジョウ",
    descriptionEn:
      "A congenital malformation of the spinal cord caused by incomplete closure of the neural tube, causing a hopping hind-limb gait and abnormal posture from an early age. Best known in Weimaraners.",
    descriptionJa:
      "神経管の閉鎖不全による先天性の脊髄形成異常で、幼少期から後肢をそろえて跳ねるような歩様や姿勢の異常がみられる。ワイマラナーでよく知られる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/congenital-and-inherited-anomalies-of-the-nervous-system-in-small-animals/congenital-and-inherited-spinal-cord-disorders-in-dogs-and-cats",
    sourceTitleEn: "Congenital and Inherited Spinal Cord Disorders in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "dandy-walker-like-malformation",
    nameEn: "Dandy-Walker-Like Malformation",
    nameJa: "ダンディー・ウォーカー様奇形",
    kana: "ダンディー・ウォーカーヨウキケイ",
    descriptionEn:
      "A congenital brain malformation in which part of the cerebellum is underdeveloped and the fourth ventricle is enlarged, causing non-progressive incoordination from puppyhood.",
    descriptionJa:
      "小脳の一部が低形成で第四脳室が拡大する先天性の脳奇形で、子犬期から非進行性の運動失調を引き起こす。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/congenital-and-inherited-anomalies-of-the-nervous-system-in-small-animals/congenital-and-inherited-cerebellar-disorders-in-dogs-and-cats",
    sourceTitleEn: "Congenital and Inherited Cerebellar Disorders in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "canine-epileptoid-cramping-syndrome",
    nameEn: "Canine Epileptoid Cramping Syndrome",
    nameJa: "犬てんかん様痙攣症候群",
    kana: "イヌテンカンヨウケイレンショウコウグン",
    descriptionEn:
      "A paroxysmal movement disorder causing episodes of cramping, tremors, and difficulty walking while the dog remains conscious, often linked to gluten sensitivity. Best known in Border Terriers.",
    descriptionJa:
      "意識を保ったまま筋肉のけいれんや震え、歩行困難が発作的に起こる運動障害で、グルテン感受性との関連が指摘されている。ボーダー・テリアでよく知られる。",
    sourceUrlEn:
      "https://scienceforanimalwelfare.org/species/dog/border-terrier/canine-epileptoid-cramping-syndrome/",
    sourceTitleEn: "Canine Epileptoid Cramping Syndrome",
    sourceSiteNameEn: "Science for Animal Welfare",
  },
  {
    slug: "scottie-cramp",
    nameEn: "Scottie Cramp",
    nameJa: "スコッティ・クランプ",
    kana: "スコッティ・クランプ",
    descriptionEn:
      "An inherited disorder of movement control in which excitement or exercise triggers episodes of muscle stiffness, arched back, and a stiff, goose-stepping gait without loss of consciousness. Occurs in Scottish Terriers.",
    descriptionJa:
      "興奮や運動をきっかけに、意識を保ったまま筋肉のこわばりや背中の弯曲、硬直した歩様が発作的に現れる遺伝性の運動制御障害。スコティッシュ・テリアにみられる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/brain-spinal-cord-and-nerve-disorders-of-dogs/congenital-and-inherited-disorders-of-the-nervous-system-in-dogs",
    sourceTitleEn: "Congenital and Inherited Disorders of the Nervous System in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "white-dog-shaker-syndrome",
    nameEn: "White Dog Shaker Syndrome",
    nameJa: "ホワイト・ドッグ・シェイカー症候群",
    kana: "ホワイト・ドッグ・シェイカーショウコウグン",
    descriptionEn:
      "An immune-related inflammatory condition of the nervous system causing generalized whole-body tremors that worsen with excitement. First described in small white breeds but can affect dogs of any color.",
    descriptionJa:
      "神経系の免疫関連性の炎症により、興奮で悪化する全身性の震えが生じる疾患。小型の白い犬種で最初に報告されたが、毛色に関係なく発症しうる。",
    sourceUrlEn: "https://vcahospitals.com/know-your-pet/shaker-syndrome-in-dogs",
    sourceTitleEn: "Shaker Syndrome in Dogs",
    sourceSiteNameEn: "VCA Animal Hospitals",
  },
  {
    slug: "cognitive-dysfunction",
    nameEn: "Canine Cognitive Dysfunction",
    nameJa: "認知機能不全症候群",
    kana: "ニンチキノウフゼンショウコウグン",
    descriptionEn:
      "An age-related decline in brain function, similar to dementia in humans, causing disorientation, altered sleep cycles, house-soiling, and changes in social behavior. Affects senior dogs.",
    descriptionJa:
      "加齢に伴う脳機能の低下で、人の認知症に似ており、見当識障害や昼夜逆転、不適切な排泄、他者との関わり方の変化を引き起こす。高齢犬にみられる。",
    sourceUrlEn: "https://vetmed.illinois.edu/pet-health-columns/canine-cognitive-dysfunction/",
    sourceTitleEn: "Canine Cognitive Dysfunction",
    sourceSiteNameEn: "University of Illinois College of Veterinary Medicine",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/4038.html",
    sourceTitleJa: "犬の認知症ってどんな病気？原因や症状、対策法まで解説！",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "cerebrovascular-disease",
    nameEn: "Cerebrovascular Disease",
    nameJa: "脳血管疾患",
    kana: "ノウケッカンシッカン",
    descriptionEn:
      "A general term for disorders of the blood vessels supplying the brain, including blocked vessels and bleeding, which cause sudden neurological signs such as head tilt, circling, or weakness.",
    descriptionJa:
      "脳に血液を送る血管の障害の総称で、血管の閉塞や出血などを含み、斜頸や旋回、脱力などの神経症状を突然引き起こす。",
    sourceUrlEn: "https://vetmed.tamu.edu/news/pet-talk/strokes-in-dogs/",
    sourceTitleEn: "Strokes in Dogs",
    sourceSiteNameEn: "Texas A&M University School of Veterinary Medicine & Biomedical Sciences",
  },
  {
    slug: "gm1-gangliosidosis",
    nameEn: "GM1 Gangliosidosis",
    nameJa: "GM1ガングリオシドーシス",
    kana: "ジーエムワンガングリオシドーシス",
    descriptionEn:
      "An inherited lysosomal storage disease in which a lipid called GM1 ganglioside accumulates in nerve cells, causing progressive incoordination, tremors, and other neurological decline in young dogs. Reported in Shiba Inu and Portuguese Water Dogs.",
    descriptionJa:
      "GM1ガングリオシドという脂質が神経細胞に蓄積する遺伝性のライソゾーム病で、若い犬に進行性の運動失調や震えなどの神経機能低下を引き起こす。柴犬やポーチュギーズ・ウォーター・ドッグで報告されている。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/congenital-and-inherited-anomalies-of-the-nervous-system-in-small-animals/congenital-and-inherited-generalized-disorders-that-affect-the-nervous-system-in-dogs-and-cats",
    sourceTitleEn:
      "Congenital and Inherited Generalized Disorders That Affect the Nervous System in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://jvma-vet.jp/mag/05408/03_2.htm",
    sourceTitleJa: "白血球リソソーム酵素測定によりGM1ガングリオシドーシスと診断された柴犬の1例",
    sourceSiteNameJa: "日本獣医師会雑誌",
  },
  {
    slug: "mucopolysaccharidosis",
    nameEn: "Mucopolysaccharidosis",
    nameJa: "ムコ多糖症",
    kana: "ムコタトウショウ",
    descriptionEn:
      "A group of inherited enzyme deficiencies in which complex sugars accumulate in tissues, causing skeletal deformities, joint problems, corneal clouding, and sometimes neurological signs.",
    descriptionJa:
      "酵素の遺伝的欠損によりムコ多糖が組織に蓄積する疾患群で、骨格の変形、関節の異常、角膜の混濁、場合により神経症状を引き起こす。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/nervous-system/congenital-and-inherited-anomalies-of-the-nervous-system-in-small-animals/congenital-and-inherited-generalized-disorders-that-affect-the-nervous-system-in-dogs-and-cats",
    sourceTitleEn:
      "Congenital and Inherited Generalized Disorders That Affect the Nervous System in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "pompe-disease",
    nameEn: "Pompe Disease",
    nameJa: "ポンペ病（糖原病II型）",
    kana: "ポンペビョウ",
    descriptionEn:
      "An inherited glycogen storage disease caused by a lysosomal enzyme deficiency, leading to glycogen accumulation in muscles and progressive weakness, regurgitation, and heart problems. Reported in Finnish and Swedish Lapphunds.",
    descriptionJa:
      "ライソゾーム酵素の遺伝的欠損により筋肉にグリコーゲンが蓄積し、進行性の筋力低下や吐出、心臓の異常を引き起こす糖原病。フィニッシュ・ラップフンドやスウェディッシュ・ラップフンドで報告されている。",
    sourceUrlEn: "https://omia.org/OMIA000419/9615/",
    sourceTitleEn: "Glycogen storage disease II in Canis lupus familiaris (dog)",
    sourceSiteNameEn: "Online Mendelian Inheritance in Animals",
  },
  // ── Eye ─────────────────────────────────────────────────
  {
    slug: "progressive-retinal-atrophy",
    nameEn: "Progressive Retinal Atrophy",
    nameJa: "進行性網膜萎縮症",
    kana: "シンコウセイモウマクイシュクショウ",
    descriptionEn:
      "A group of inherited diseases in which the retinal photoreceptors gradually degenerate, starting with night blindness and progressing to complete blindness. Occurs in many breeds.",
    descriptionJa:
      "網膜の視細胞が徐々に変性する遺伝性疾患の一群で、夜盲から始まり最終的には失明に至る。多くの犬種で発生する。",
    sourceUrlEn: "https://www.acvo.org/common-conditions-1/2018/2/2/pra",
    sourceTitleEn: "PRA (Progressive Retinal Atrophy)",
    sourceSiteNameEn: "American College of Veterinary Ophthalmologists",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/5334.html",
    sourceTitleJa: "犬の視力も低下するの？ 意外と知らない、犬の目の話",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "cataracts",
    nameEn: "Cataracts",
    nameJa: "白内障",
    kana: "ハクナイショウ",
    descriptionEn:
      "Clouding of the eye's lens that blocks light from reaching the retina, causing impaired vision that can progress to blindness. May be inherited, age-related, or secondary to diabetes.",
    descriptionJa:
      "眼の水晶体が白く濁り、光が網膜に届きにくくなることで視覚障害を生じ、進行すると失明に至る疾患。遺伝性、加齢性、糖尿病に続発するものなどがある。",
    sourceUrlEn: "https://www.acvo.org/common-conditions-1/2018/3/1/cataracts",
    sourceTitleEn: "Cataracts",
    sourceSiteNameEn: "American College of Veterinary Ophthalmologists",
    sourceUrlJa: "https://www.vmth.ous.ac.jp/medical/clinical-departments/ophthalmology/cataract/",
    sourceTitleJa: "白内障について",
    sourceSiteNameJa: "岡山理科大学獣医学教育病院",
  },
  {
    slug: "glaucoma",
    nameEn: "Glaucoma",
    nameJa: "緑内障",
    kana: "リョクナイショウ",
    descriptionEn:
      "A condition in which increased pressure inside the eye damages the retina and optic nerve, causing pain and progressive vision loss. Primary inherited forms occur in breeds such as Cocker Spaniels, Basset Hounds and Shiba Inu.",
    descriptionJa:
      "眼圧の上昇により網膜や視神経が障害され、痛みと進行性の視力低下を引き起こす疾患。原発性の遺伝的なタイプはアメリカン・コッカー・スパニエル、バセット・ハウンド、柴犬などに見られる。",
    sourceUrlEn: "https://www.acvo.org/common-conditions-1/2018/2/2/glaucoma",
    sourceTitleEn: "Glaucoma",
    sourceSiteNameEn: "American College of Veterinary Ophthalmologists",
    sourceUrlJa: "https://www.vmth.ous.ac.jp/medical/clinical-departments/ophthalmology/glaucoma/",
    sourceTitleJa: "緑内障について",
    sourceSiteNameJa: "岡山理科大学獣医学教育病院",
  },
  {
    slug: "entropion",
    nameEn: "Entropion",
    nameJa: "眼瞼内反症",
    kana: "ガンケンナイハンショウ",
    descriptionEn:
      "An eyelid abnormality in which the eyelid margin rolls inward, so that hair and lashes rub against the cornea and cause irritation, tearing and ulceration. Common in breeds with heavy facial folds, such as the Shar-Pei and Chow Chow.",
    descriptionJa:
      "まぶたの縁が内側に巻き込まれ、被毛やまつ毛が角膜に接触して刺激・流涙・角膜潰瘍を招く眼瞼の異常。シャー・ペイやチャウ・チャウなど顔のしわが多い犬種に多い。",
    sourceUrlEn: "https://www.acvo.org/common-conditions-1/2018/2/2/entropion",
    sourceTitleEn: "Entropion",
    sourceSiteNameEn: "American College of Veterinary Ophthalmologists",
  },
  {
    slug: "ectropion",
    nameEn: "Ectropion",
    nameJa: "眼瞼外反症",
    kana: "ガンケンガイハンショウ",
    descriptionEn:
      "An eyelid abnormality in which the lower eyelid droops or turns outward, exposing the conjunctiva and leading to dryness and chronic conjunctivitis. Common in breeds with loose facial skin, such as Bloodhounds and Saint Bernards.",
    descriptionJa:
      "下まぶたが垂れ下がったり外側にめくれたりして結膜が露出し、乾燥や慢性結膜炎を起こしやすくなる眼瞼の異常。ブラッドハウンドやセント・バーナードなど顔の皮膚がたるんだ犬種に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/eye-disorders-of-dogs/disorders-of-the-eyelids-in-dogs",
    sourceTitleEn: "Disorders of the Eyelids in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "lens-luxation",
    nameEn: "Lens Luxation",
    nameJa: "水晶体脱臼",
    kana: "スイショウタイダッキュウ",
    descriptionEn:
      "Displacement of the lens from its normal position due to weakened supporting fibres, which can cause inflammation, painful secondary glaucoma and vision loss. The primary inherited form is common in terrier breeds.",
    descriptionJa:
      "水晶体を支える線維が弱くなり、水晶体が本来の位置からずれる疾患で、炎症や痛みを伴う続発性緑内障、視力低下の原因となる。原発性の遺伝的なタイプはテリア種に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/emergency-medicine-and-critical-care/ophthalmic-emergencies-in-small-animals/dislocation-of-the-lens-in-small-animals",
    sourceTitleEn: "Dislocation of the Lens in Small Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "collie-eye-anomaly",
    nameEn: "Collie Eye Anomaly",
    nameJa: "コリー眼異常",
    kana: "コリーガンイジョウ",
    descriptionEn:
      "An inherited developmental disorder of the back of the eye, mainly underdevelopment of the choroid, sometimes with coloboma or retinal detachment. Severity ranges from no visible effect to blindness. Occurs in collie-type herding breeds.",
    descriptionJa:
      "主に脈絡膜の低形成を特徴とする眼底の遺伝性発育異常で、コロボーマや網膜剥離を伴うこともある。症状は無症状から失明までさまざま。コリー系の牧羊犬種に見られる。",
    sourceUrlEn: "https://ofa.org/collie-eye-anomaly/",
    sourceTitleEn: "Collie Eye Anomaly (CEA)",
    sourceSiteNameEn: "Orthopedic Foundation for Animals",
  },
  {
    slug: "retinal-dysplasia",
    nameEn: "Retinal Dysplasia",
    nameJa: "網膜形成不全",
    kana: "モウマクケイセイフゼン",
    descriptionEn:
      "Abnormal development of the retina, ranging from small retinal folds with little effect on vision to retinal detachment and blindness. Inherited forms occur in several breeds, including Labrador Retrievers and English Springer Spaniels.",
    descriptionJa:
      "網膜の発育異常で、視覚にほとんど影響しない小さなひだから、網膜剥離や失明に至るものまで程度はさまざま。ラブラドール・レトリーバーやイングリッシュ・スプリンガー・スパニエルなど複数の犬種に遺伝性のものが見られる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/eye-disorders-of-dogs/disorders-of-the-retina-choroid-and-optic-disk-ocular-fundus-in-dogs",
    sourceTitleEn: "Disorders of the Retina, Choroid, and Optic Disk (Ocular Fundus) in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "retinal-detachment",
    nameEn: "Retinal Detachment",
    nameJa: "網膜剥離",
    kana: "モウマクハクリ",
    descriptionEn:
      "Separation of the retina from the underlying layers of the eye, causing partial or complete vision loss. It may result from congenital defects, inflammation, high blood pressure or trauma.",
    descriptionJa:
      "網膜が眼球の下層から剥がれることで、部分的または完全な視力喪失を引き起こす状態。先天異常、炎症、高血圧、外傷などが原因となる。",
    sourceUrlEn: "https://www.acvo.org/common-conditions-1/2018/2/2/retinal-detachment",
    sourceTitleEn: "Retinal Detachment",
    sourceSiteNameEn: "American College of Veterinary Ophthalmologists",
    sourceUrlJa:
      "https://www.vmth.ous.ac.jp/medical/clinical-departments/ophthalmology/retinal-disease/",
    sourceTitleJa: "網膜疾患について",
    sourceSiteNameJa: "岡山理科大学獣医学教育病院",
  },
  {
    slug: "congenital-stationary-night-blindness",
    nameEn: "Congenital Stationary Night Blindness",
    nameJa: "先天性停止性夜盲症",
    kana: "センテンセイテイシセイヤモウショウ",
    descriptionEn:
      "An inherited retinal disorder present from birth that causes poor vision in dim light, often with reduced daytime vision as well, and usually does not progress. Best known in the Briard.",
    descriptionJa:
      "生まれつき暗い場所での視力が低下する遺伝性の網膜疾患で、昼間の視力も低下していることが多く、通常は進行しない。ブリアードでよく知られる。",
    sourceUrlEn: "https://omia.org/OMIA001486/9615/",
    sourceTitleEn:
      "Night blindness, congenital stationary, LRIT3-related in Canis lupus familiaris (dog)",
    sourceSiteNameEn: "Online Mendelian Inheritance in Animals",
  },
  {
    slug: "corneal-dystrophy",
    nameEn: "Corneal Dystrophy",
    nameJa: "角膜ジストロフィー",
    kana: "カクマクジストロフィー",
    descriptionEn:
      "An inherited, non-inflammatory condition in which lipid or mineral deposits form in the cornea, usually in both eyes, producing grey-white opacities. Vision is often only mildly affected.",
    descriptionJa:
      "角膜に脂質やミネラルが沈着し、通常は両眼に灰白色の混濁が生じる、炎症を伴わない遺伝性の疾患。視覚への影響は軽度であることが多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/eye-diseases-and-disorders/ophthalmology/the-cornea-in-animals",
    sourceTitleEn: "The Cornea in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "corneal-ulcer",
    nameEn: "Corneal Ulcer",
    nameJa: "角膜潰瘍",
    kana: "カクマクカイヨウ",
    descriptionEn:
      "A wound in which the outer layers of the cornea are lost, causing pain, squinting and tearing; deep ulcers can threaten the eye. Breeds with prominent eyes, such as brachycephalic breeds, are predisposed.",
    descriptionJa:
      "角膜の表層が欠損した状態で、痛み、目をしょぼつかせる、流涙などを引き起こし、深い潰瘍では眼球が危険にさらされる。眼球が突出した短頭種などで起こりやすい。",
    sourceUrlEn: "https://www.acvo.org/common-conditions-1/2018/2/2/corneal-ulcer",
    sourceTitleEn: "Corneal Ulcer",
    sourceSiteNameEn: "American College of Veterinary Ophthalmologists",
    sourceUrlJa: "https://www.vetmed.hokudai.ac.jp/VMTH/department/ophthalmology/",
    sourceTitleJa: "眼科",
    sourceSiteNameJa: "北海道大学動物医療センター",
  },
  {
    slug: "pannus",
    nameEn: "Pannus",
    nameJa: "パンヌス（慢性表在性角膜炎）",
    kana: "パンヌス",
    descriptionEn:
      "A chronic, immune-mediated inflammation of the cornea in which blood vessels and pigment spread across its surface, which can impair vision if it progresses. Aggravated by ultraviolet light and common in German Shepherd Dogs.",
    descriptionJa:
      "角膜に慢性の免疫介在性炎症が起こり、血管や色素が角膜表面に広がる疾患で、進行すると視覚が損なわれる。紫外線で悪化し、ジャーマン・シェパード・ドッグに多い。",
    sourceUrlEn: "https://www.acvo.org/common-conditions-1/2018/2/2/pannus",
    sourceTitleEn: "Pannus",
    sourceSiteNameEn: "American College of Veterinary Ophthalmologists",
  },
  {
    slug: "keratoconjunctivitis-sicca",
    nameEn: "Keratoconjunctivitis Sicca",
    nameJa: "乾性角結膜炎（ドライアイ）",
    kana: "カンセイカクケツマクエン",
    descriptionEn:
      "Inflammation of the cornea and conjunctiva caused by insufficient tear production, often immune-mediated, leading to sticky discharge, redness and corneal damage. Common in breeds such as Cocker Spaniels and West Highland White Terriers.",
    descriptionJa:
      "涙の分泌不足により角膜と結膜に炎症が起こる疾患で、免疫介在性のことが多く、粘り気のある目やに、充血、角膜障害を招く。コッカー・スパニエルやウエスト・ハイランド・ホワイト・テリアなどに多い。",
    sourceUrlEn:
      "https://www.acvo.org/common-conditions-1/2018/2/2/dry-eye-keratoconjunctivitis-sicca",
    sourceTitleEn: "Dry Eye (Keratoconjunctivitis sicca)",
    sourceSiteNameEn: "American College of Veterinary Ophthalmologists",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/9189.html",
    sourceTitleJa:
      "【注目の最新治療】犬の乾性角結膜炎に血液を用いた再生医療（イヌ血小板由来成長因子療法）の効果とは？",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "distichiasis",
    nameEn: "Distichiasis",
    nameJa: "睫毛重生",
    kana: "ショウモウジュウセイ",
    descriptionEn:
      "A condition in which extra eyelashes grow from the eyelid margin, sometimes rubbing against the cornea and causing irritation, tearing or ulcers. Seen in many breeds, including Cocker Spaniels and Shih Tzus.",
    descriptionJa:
      "まぶたの縁から余分なまつ毛が生える状態で、角膜に触れると刺激、流涙、角膜潰瘍の原因となる。コッカー・スパニエルやシー・ズーなど多くの犬種に見られる。",
    sourceUrlEn: "https://www.acvo.org/common-conditions-1/2018/2/2/distichiasis",
    sourceTitleEn: "Distichia",
    sourceSiteNameEn: "American College of Veterinary Ophthalmologists",
  },
  {
    slug: "cherry-eye",
    nameEn: "Cherry Eye",
    nameJa: "チェリーアイ（第三眼瞼腺脱出）",
    kana: "チェリーアイ",
    descriptionEn:
      "Prolapse of the gland of the third eyelid, which appears as a red, rounded swelling in the inner corner of the eye. Usually seen in young dogs, especially brachycephalic breeds, Beagles and Cocker Spaniels.",
    descriptionJa:
      "第三眼瞼の腺が飛び出し、目頭に赤く丸い腫れとして見える状態。若い犬に多く、特に短頭種、ビーグル、コッカー・スパニエルで見られる。",
    sourceUrlEn: "https://www.acvo.org/common-conditions-1/2018/2/2/cherry-eye",
    sourceTitleEn: "Cherry Eye",
    sourceSiteNameEn: "American College of Veterinary Ophthalmologists",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/3450.html",
    sourceTitleJa: "犬のチェリーアイ｜症状や原因、かかりやすい犬種や治療法など徹底解説！",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "epiphora",
    nameEn: "Epiphora",
    nameJa: "流涙症",
    kana: "リュウルイショウ",
    descriptionEn:
      "Excessive overflow of tears onto the face, caused by increased tear production or poor drainage through the tear ducts, often leading to tear staining. Common in small and brachycephalic breeds.",
    descriptionJa:
      "涙の産生増加や涙管からの排出不良により、涙が顔にあふれ出る状態で、涙やけの原因となる。小型犬や短頭種に多い。",
    sourceUrlEn: "https://vcahospitals.com/know-your-pet/epiphora-in-dogs",
    sourceTitleEn: "Eye Discharge (Epiphora) in Dogs",
    sourceSiteNameEn: "VCA Animal Hospitals",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/2054.html",
    sourceTitleJa: "犬の「涙やけ」…原因や対処法、予防法を解説",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "iris-coloboma",
    nameEn: "Iris Coloboma",
    nameJa: "虹彩欠損",
    kana: "コウサイケッソン",
    descriptionEn:
      "A congenital defect in which part of the iris fails to develop, leaving a notch or hole that can make the eye sensitive to bright light. Associated with the merle coat pattern.",
    descriptionJa:
      "虹彩の一部が発育せず、切れ込みや欠損が生じる先天異常で、まぶしさを感じやすくなることがある。マール毛色との関連が知られる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/eye-disorders-of-dogs/disorders-of-the-anterior-uvea-in-dogs",
    sourceTitleEn: "Disorders of the Anterior Uvea in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "microphthalmia",
    nameEn: "Microphthalmia",
    nameJa: "小眼球症",
    kana: "ショウガンキュウショウ",
    descriptionEn:
      "A congenital condition in which one or both eyes are abnormally small, often with other eye defects and reduced vision. Associated with the merle gene, particularly in dogs that inherit two copies.",
    descriptionJa:
      "片眼または両眼が異常に小さい先天性の状態で、他の眼の異常や視力低下を伴うことが多い。マール遺伝子との関連があり、特にこれを2つ受け継いだ犬で見られる。",
    sourceUrlEn: "https://omia.org/OMIA000649/9615/",
    sourceTitleEn: "Microphthalmia in Canis lupus familiaris (dog)",
    sourceSiteNameEn: "Online Mendelian Inheritance in Animals",
  },
  {
    slug: "persistent-pupillary-membranes",
    nameEn: "Persistent Pupillary Membranes",
    nameJa: "瞳孔膜遺残",
    kana: "ドウコウマクイザン",
    descriptionEn:
      "Remnants of a fetal membrane that normally disappears after birth, seen as strands across the pupil. Most cause no problems, but strands attached to the cornea or lens can cause opacities. Well known in the Basenji.",
    descriptionJa:
      "本来は出生後に消失する胎生期の膜が残り、瞳孔を横切る糸状の組織として見られる状態。多くは無害だが、角膜や水晶体に付着すると混濁の原因となる。バセンジーでよく知られる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/eye-diseases-and-disorders/ophthalmology/the-anterior-uvea-in-animals",
    sourceTitleEn: "The Anterior Uvea in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "ocular-melanosis",
    nameEn: "Ocular Melanosis",
    nameJa: "眼メラノーシス",
    kana: "ガンメラノーシス",
    descriptionEn:
      "An inherited condition in which pigment-laden cells accumulate in the eye, especially the iris and surrounding tissues, which can block fluid drainage and lead to secondary glaucoma. Best known in the Cairn Terrier.",
    descriptionJa:
      "色素を含む細胞が虹彩やその周囲の組織に蓄積する遺伝性の疾患で、眼房水の排出が妨げられて続発性緑内障に至ることがある。ケアーン・テリアでよく知られる。",
    sourceUrlEn: "https://omia.org/OMIA001804/9615/",
    sourceTitleEn: "Ocular melanosis in Canis lupus familiaris (dog)",
    sourceSiteNameEn: "Online Mendelian Inheritance in Animals",
  },
  {
    slug: "blindness",
    nameEn: "Blindness",
    nameJa: "失明",
    kana: "シツメイ",
    descriptionEn:
      "Partial or complete loss of vision, resulting from a wide range of causes such as cataracts, retinal degeneration, glaucoma or optic nerve disease. Many dogs adapt well to familiar surroundings.",
    descriptionJa:
      "白内障、網膜変性、緑内障、視神経疾患などさまざまな原因によって生じる、部分的または完全な視力の喪失。多くの犬は慣れた環境であればうまく適応できる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/emergency-medicine-and-critical-care/ophthalmic-emergencies-in-small-animals/acute-vision-loss-in-small-animals",
    sourceTitleEn: "Acute Vision Loss in Small Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "eye-disease",
    nameEn: "Eye Disease",
    nameJa: "眼疾患",
    kana: "ガンシッカン",
    descriptionEn:
      "A general term for disorders affecting the eyes and surrounding structures, including the eyelids, cornea, lens and retina. Effects range from irritation and discomfort to pain and vision loss.",
    descriptionJa:
      "まぶた、角膜、水晶体、網膜など、眼とその周囲の組織に起こる疾患の総称。症状は軽い刺激や不快感から、痛みや視力喪失までさまざま。",
    sourceUrlEn: "https://ofa.org/diseases/eye-disease/",
    sourceTitleEn: "Eye Certification",
    sourceSiteNameEn: "Orthopedic Foundation for Animals",
    sourceUrlJa: "https://www.vetmed.hokudai.ac.jp/VMTH/department/ophthalmology/",
    sourceTitleJa: "眼科",
    sourceSiteNameJa: "北海道大学動物医療センター",
  },
  // ── Ear ─────────────────────────────────────────────────
  {
    slug: "otitis-externa",
    nameEn: "Otitis Externa",
    nameJa: "外耳炎",
    kana: "ガイジエン",
    descriptionEn:
      "Inflammation of the external ear canal, often linked to allergies, moisture or infection, causing itching, head shaking, odour and discharge. Common in dogs with floppy or hairy ears.",
    descriptionJa:
      "外耳道の炎症で、アレルギー、湿気、感染などが関わることが多く、かゆみ、頭を振る動作、においや耳だれを引き起こす。垂れ耳や耳道の毛が多い犬に多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/otitis-externa/",
    sourceTitleEn: "Otitis Externa",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/1566.html",
    sourceTitleJa: "犬が頭を振る、耳が臭うのは外耳炎かも。 症状や治療法を解説",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "deafness",
    nameEn: "Deafness",
    nameJa: "難聴",
    kana: "ナンチョウ",
    descriptionEn:
      "Partial or complete loss of hearing, which may be congenital or acquired with age, infection or injury. Congenital deafness is associated with white coat and merle genes and is well known in Dalmatians.",
    descriptionJa:
      "部分的または完全な聴力の喪失で、先天性のものと、加齢・感染・外傷などによる後天性のものがある。先天性難聴は白い毛色やマールの遺伝子と関連し、ダルメシアンでよく知られる。",
    sourceUrlEn: "https://www.merckvetmanual.com/dog-owners/ear-disorders-of-dogs/deafness-in-dogs",
    sourceTitleEn: "Deafness in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  // ── Cardiovascular ──────────────────────────────────────
  {
    slug: "mitral-valve-disease",
    nameEn: "Mitral Valve Disease",
    nameJa: "僧帽弁疾患",
    kana: "ソウボウベンシッカン",
    descriptionEn:
      "Degenerative thickening and leakage of the mitral valve leading to progressive heart failure. The most common cardiac disease in dogs, particularly in small breeds.",
    descriptionJa:
      "僧帽弁の変性・肥厚による弁閉鎖不全で、進行性の心不全を招く。犬で最も多い心疾患であり、小型犬に特に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/circulatory-system/various-heart-diseases-in-dogs-and-cats/myxomatous-atrioventricular-valve-degeneration-in-dogs-and-cats",
    sourceTitleEn: "Myxomatous Atrioventricular Valve Degeneration in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/4584.html",
    sourceTitleJa: "犬の弁膜症ってどんな病気？原因や症状、対策法まで解説！",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "dilated-cardiomyopathy",
    nameEn: "Dilated Cardiomyopathy",
    nameJa: "拡張型心筋症",
    kana: "カクチョウガタシンキンショウ",
    descriptionEn:
      "A disease of the heart muscle causing the heart chambers to enlarge and pump inefficiently, leading to congestive heart failure and arrhythmias. Common in large breeds.",
    descriptionJa:
      "心筋の機能不全により心室が拡大し、ポンプ機能が低下する疾患。うっ血性心不全や不整脈を招き、大型犬に多く見られる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/circulatory-system/cardiomyopathy-in-dogs-and-cats/dilated-cardiomyopathy-in-dogs-and-cats",
    sourceTitleEn: "Dilated Cardiomyopathy in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/2520.html",
    sourceTitleJa: "犬の心筋症とは？ 症状や治療法について",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "patent-ductus-arteriosus",
    nameEn: "Patent Ductus Arteriosus",
    nameJa: "動脈管開存症",
    kana: "ドウミャクカンカイゾンショウ",
    descriptionEn:
      "A congenital defect in which the fetal blood vessel connecting the aorta and pulmonary artery fails to close after birth, causing left heart volume overload.",
    descriptionJa:
      "胎生期に大動脈と肺動脈をつなぐ動脈管が出生後も開存し続ける先天性疾患で、左心系への容量負荷をきたす。",
    sourceUrlEn: "https://www.acvs.org/small-animal/patent-ductus-arteriosus-pda-in-small-animals/",
    sourceTitleEn: "Patent Ductus Arteriosus (PDA) in Small Animals",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
  },
  {
    slug: "subaortic-stenosis",
    nameEn: "Subaortic Stenosis",
    nameJa: "大動脈弁下狭窄症",
    kana: "ダイドウミャクベンカキョウサクショウ",
    descriptionEn:
      "A congenital narrowing just below the aortic valve that obstructs blood flow out of the left ventricle, causing a heart murmur and, in severe cases, fainting, heart failure or sudden death. Affects large breeds such as Newfoundlands and Boxers.",
    descriptionJa:
      "大動脈弁のすぐ下が生まれつき狭くなり、左心室からの血液の流出が妨げられる疾患で、心雑音を生じ、重症例では失神、心不全、突然死を招く。ニューファンドランドやボクサーなどの大型犬に見られる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/circulatory-system/congenital-and-inherited-anomalies-of-the-cardiovascular-system/stenosis-of-the-semilunar-valves-in-animals#Aortic-Stenosis_v101099877",
    sourceTitleEn: "Stenosis of the Semilunar Valves in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jstage.jst.go.jp/article/jsvc/35/1/35_1_58/_article/-char/ja/",
    sourceTitleJa: "経皮的バルーン弁口拡大術を行った大動脈弁下狭窄症の犬の2例",
    sourceSiteNameJa: "動物の循環器",
  },
  {
    slug: "pulmonic-stenosis",
    nameEn: "Pulmonic Stenosis",
    nameJa: "肺動脈狭窄症",
    kana: "ハイドウミャクキョウサクショウ",
    descriptionEn:
      "A congenital narrowing at or near the pulmonic valve that obstructs blood flow from the right ventricle to the lungs, causing a heart murmur and, in severe cases, exercise intolerance or heart failure. Common in breeds such as Bulldogs and Boxers.",
    descriptionJa:
      "肺動脈弁やその周辺が生まれつき狭く、右心室から肺への血流が妨げられる疾患で、心雑音を生じ、重症例では運動不耐性や心不全を引き起こす。ブルドッグやボクサーなどに多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/circulatory-system/congenital-and-inherited-anomalies-of-the-cardiovascular-system/stenosis-of-the-semilunar-valves-in-animals#Pulmonic-Stenosis_v101099921",
    sourceTitleEn: "Stenosis of the Semilunar Valves in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jstage.jst.go.jp/article/jsvc/45/2/45_35/_article/-char/ja/",
    sourceTitleJa: "肺動脈狭窄症に対する外科治療",
    sourceSiteNameJa: "動物の循環器",
  },
  {
    slug: "tetralogy-of-fallot",
    nameEn: "Tetralogy of Fallot",
    nameJa: "ファロー四徴症",
    kana: "ファローシチョウショウ",
    descriptionEn:
      "A congenital heart malformation combining four defects: pulmonic stenosis, a ventricular septal defect, an overriding aorta and right ventricular thickening, causing poorly oxygenated blood, bluish gums and exercise intolerance. Reported in the Keeshond.",
    descriptionJa:
      "肺動脈狭窄、心室中隔欠損、大動脈騎乗、右心室肥大の4つの異常が組み合わさった先天性心奇形で、酸素の乏しい血液が全身に流れ、歯茎が青紫色になるチアノーゼや運動不耐性を招く。キースホンドでの報告が知られる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/circulatory-system/congenital-and-inherited-anomalies-of-the-cardiovascular-system/uncommon-congenital-defects-of-the-cardiovascular-system-in-animals#Tetralogy-of-Fallot_v101100270",
    sourceTitleEn: "Uncommon Congenital Defects of the Cardiovascular System in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "congenital-heart-disease",
    nameEn: "Congenital Heart Disease",
    nameJa: "先天性心疾患",
    kana: "センテンセイシンシッカン",
    descriptionEn:
      "A general term for structural heart defects present from birth, such as patent ductus arteriosus, valve stenosis and septal defects. Effects range from a harmless murmur to heart failure.",
    descriptionJa:
      "動脈管開存症、弁の狭窄、中隔欠損など、生まれつき存在する心臓の構造異常の総称。影響は無害な心雑音のみのものから心不全に至るものまでさまざま。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/heart-and-blood-vessel-disorders-of-dogs/congenital-and-inherited-disorders-of-the-cardiovascular-system-in-dogs",
    sourceTitleEn: "Congenital and Inherited Disorders of the Cardiovascular System in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "heart-disease",
    nameEn: "Heart Disease",
    nameJa: "心疾患",
    kana: "シンシッカン",
    descriptionEn:
      "A general term for disorders of the heart, including congenital defects, valve disease, heart muscle disease and rhythm disturbances. Advanced disease can lead to coughing, exercise intolerance and heart failure.",
    descriptionJa:
      "先天性の奇形、弁膜症、心筋症、不整脈など、心臓に起こる疾患の総称。進行すると咳、運動不耐性、心不全などを招く。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/heart-and-blood-vessel-disorders-of-dogs/heart-disease-in-dogs",
    sourceTitleEn: "Heart Disease in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  // ── Blood and Immune ────────────────────────────────────
  {
    slug: "von-willebrand-disease",
    nameEn: "Von Willebrand Disease",
    nameJa: "フォン・ヴィレブランド病",
    kana: "フォン・ヴィレブランドビョウ",
    descriptionEn:
      "The most common inherited bleeding disorder in dogs, caused by a deficiency or defect of von Willebrand factor, which helps platelets form clots, leading to prolonged bleeding after injury or surgery. Well known in Dobermann Pinschers.",
    descriptionJa:
      "血小板による止血を助けるフォン・ヴィレブランド因子の不足や異常によって起こる、犬で最も多い遺伝性の出血性疾患で、けがや手術後の出血が止まりにくくなる。ドーベルマンでよく知られる。",
    sourceUrlEn:
      "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/von-willebrand-disease",
    sourceTitleEn: "Von Willebrand Disease",
    sourceSiteNameEn: "Cornell University College of Veterinary Medicine",
  },
  {
    slug: "hemophilia",
    nameEn: "Hemophilia",
    nameJa: "血友病",
    kana: "ケツユウビョウ",
    descriptionEn:
      "An inherited bleeding disorder caused by a deficiency of clotting factor VIII (hemophilia A) or IX (hemophilia B), leading to prolonged or spontaneous bleeding into joints, muscles and tissues. Because it is X-linked, mostly males are affected.",
    descriptionJa:
      "血液凝固第VIII因子（血友病A）または第IX因子（血友病B）の欠乏による遺伝性の出血性疾患で、関節、筋肉、組織内への出血が長引いたり自然に起きたりする。X連鎖性のため、主にオスが発症する。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/circulatory-system/hemostatic-disorders/coagulation-protein-disorders-in-animals#Congenital-Coagulation-Protein-Disorders_v96592688",
    sourceTitleEn: "Coagulation Protein Disorders in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "factor-vii-deficiency",
    nameEn: "Factor VII Deficiency",
    nameJa: "第VII因子欠乏症",
    kana: "ダイナナインシケツボウショウ",
    descriptionEn:
      "An inherited deficiency of clotting factor VII that usually causes only a mild bleeding tendency and often goes unnoticed until surgery or injury. Best known in Beagles.",
    descriptionJa:
      "血液凝固第VII因子が遺伝的に不足する疾患で、出血傾向は通常軽度であり、手術やけがの際まで気づかれないことも多い。ビーグルでよく知られる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/circulatory-system/hemostatic-disorders/coagulation-protein-disorders-in-animals#Congenital-Coagulation-Protein-Disorders_v96592688",
    sourceTitleEn: "Coagulation Protein Disorders in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa:
      "https://www.jstage.jst.go.jp/article/expanim1978/36/4/36_4_423/_article/-char/ja/",
    sourceTitleJa: "イヌの先天性第VII因子低下症例",
    sourceSiteNameJa: "Experimental Animals",
  },
  {
    slug: "thrombopathia",
    nameEn: "Thrombopathia",
    nameJa: "血小板機能異常症",
    kana: "ケッショウバンキノウイジョウショウ",
    descriptionEn:
      "An inherited disorder in which platelets are present in normal numbers but do not function properly, causing bleeding from the gums and nose, bruising, and prolonged bleeding after injury. Reported in breeds such as the Basset Hound.",
    descriptionJa:
      "血小板の数は正常でも機能が正しく働かない遺伝性の疾患で、歯肉や鼻からの出血、皮下出血、けが後の出血の長期化を引き起こす。バセット・ハウンドなどで報告がある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/circulatory-system/hemostatic-disorders/platelet-disorders-in-animals#Congenital-Platelet-Function-Disorders_v96592560",
    sourceTitleEn: "Platelet Disorders in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "cyclic-neutropenia",
    nameEn: "Cyclic Neutropenia",
    nameJa: "周期性好中球減少症",
    kana: "シュウキセイコウチュウキュウゲンショウショウ",
    descriptionEn:
      "An inherited disorder in which neutrophil counts drop at regular intervals, leaving affected puppies prone to recurrent fever and severe infections. Occurs in grey-coated Collies and is also called grey collie syndrome.",
    descriptionJa:
      "好中球の数が周期的に減少する遺伝性の疾患で、発症した子犬は発熱や重い感染症を繰り返しやすい。グレーの毛色のコリーに見られ、グレーコリー症候群とも呼ばれる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/blood-disorders-of-dogs/white-blood-cell-disorders-of-dogs#v3201135",
    sourceTitleEn: "White Blood Cell Disorders of Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "canine-leukocyte-adhesion-deficiency",
    nameEn: "Canine Leukocyte Adhesion Deficiency",
    nameJa: "犬白血球接着不全症",
    kana: "イヌハッケッキュウセッチャクフゼンショウ",
    descriptionEn:
      "An inherited immune disorder in which white blood cells cannot leave the bloodstream to reach sites of infection, leading to severe recurrent infections in puppies. Occurs in Irish Setters and Irish Red and White Setters.",
    descriptionJa:
      "白血球が血管外へ出て感染部位に到達できない遺伝性の免疫疾患で、子犬期から重い感染症を繰り返す。アイリッシュ・セターやアイリッシュ・レッド・アンド・ホワイト・セターに見られる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/immune-system/immunologic-diseases/primary-immunodeficiencies-in-animals#Leukocyte-Adhesion-Deficiency_v48829369",
    sourceTitleEn: "Primary Immunodeficiencies in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "anemia",
    nameEn: "Anemia",
    nameJa: "貧血",
    kana: "ヒンケツ",
    descriptionEn:
      "A reduction in red blood cells or hemoglobin that lowers the blood's ability to carry oxygen, causing pale gums, weakness and fatigue. It results from blood loss, red cell destruction or reduced production.",
    descriptionJa:
      "赤血球やヘモグロビンが減少し、血液の酸素運搬能力が低下した状態で、歯茎の蒼白、虚弱、疲れやすさを引き起こす。出血、赤血球の破壊、産生の低下などが原因となる。",
    sourceUrlEn: "https://www.merckvetmanual.com/dog-owners/blood-disorders-of-dogs/anemia-in-dogs",
    sourceTitleEn: "Anemia in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/4595.html",
    sourceTitleJa: "犬の貧血｜原因や症状、治療法を解説！",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "immune-mediated-hemolytic-anemia",
    nameEn: "Immune-Mediated Hemolytic Anemia",
    nameJa: "免疫介在性溶血性貧血",
    kana: "メンエキカイザイセイヨウケツセイヒンケツ",
    descriptionEn:
      "A condition in which the immune system attacks and destroys the dog's own red blood cells, causing anemia that can be sudden and life-threatening. Cocker Spaniels are among the breeds frequently affected.",
    descriptionJa:
      "免疫系が自身の赤血球を攻撃・破壊することで貧血を起こす疾患で、急激に進行して命に関わることがある。コッカー・スパニエルは発症の多い犬種のひとつ。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/blood-disorders-of-dogs/anemia-in-dogs#v3200868",
    sourceTitleEn: "Anemia in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/2857.html",
    sourceTitleJa: "犬の免疫介在性溶血性貧血（IMHA)って？ 症状や治療法を解説",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "pyruvate-kinase-deficiency",
    nameEn: "Pyruvate Kinase Deficiency",
    nameJa: "ピルビン酸キナーゼ欠損症",
    kana: "ピルビンサンキナーゼケッソンショウ",
    descriptionEn:
      "An inherited enzyme deficiency that shortens the lifespan of red blood cells, causing chronic hemolytic anemia and, over time, abnormal bone hardening. Reported in breeds such as Basenjis, Beagles and West Highland White Terriers.",
    descriptionJa:
      "赤血球の酵素が遺伝的に欠損して赤血球の寿命が短くなり、慢性の溶血性貧血を起こす疾患で、経過とともに骨が異常に硬くなる。バセンジー、ビーグル、ウエスト・ハイランド・ホワイト・テリアなどで報告がある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/blood-disorders-of-dogs/anemia-in-dogs#v3200892",
    sourceTitleEn: "Anemia in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "hereditary-stomatocytosis",
    nameEn: "Hereditary Stomatocytosis",
    nameJa: "遺伝性有口赤血球症",
    kana: "イデンセイユウコウセッケッキュウショウ",
    descriptionEn:
      "An inherited red blood cell disorder in which cells take on a cup-like shape with a slit-shaped central pallor and break down more easily, usually causing mild anemia. Reported in Alaskan Malamutes and Miniature Schnauzers.",
    descriptionJa:
      "赤血球が中央に口のような裂け目状の淡い部分を持つ形となり、壊れやすくなる遺伝性の赤血球疾患で、通常は軽度の貧血を起こす。アラスカン・マラミュートやミニチュア・シュナウザーで報告がある。",
    sourceUrlEn: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3596261",
    sourceTitleEn:
      "Cation-leak stomatocytosis in Standard Schnauzers does not cosegregate with coding mutations in the RhAG, SLC4A1, or GLUT1 genes associated with human disease",
    sourceSiteNameEn: "PubMed Central",
  },
  {
    slug: "autoimmune-disease",
    nameEn: "Autoimmune Disease",
    nameJa: "自己免疫疾患",
    kana: "ジコメンエキシッカン",
    descriptionEn:
      "A general term for disorders in which the immune system mistakenly attacks the body's own tissues, such as red blood cells, skin, joints or glands. Signs depend on which organs are targeted.",
    descriptionJa:
      "免疫系が誤って赤血球、皮膚、関節、腺など自分自身の組織を攻撃してしまう疾患の総称。症状は攻撃される臓器によって異なる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/immune-disorders-of-dogs/disorders-involving-cytotoxic-antibodies-type-ii-reactions-in-dogs",
    sourceTitleEn: "Disorders Involving Cytotoxic Antibodies (Type II Reactions) in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "histiocytosis",
    nameEn: "Histiocytosis",
    nameJa: "組織球症",
    kana: "ソシキキュウショウ",
    descriptionEn:
      "A group of disorders involving abnormal proliferation of histiocytes, a type of immune cell, ranging from reactive inflammatory forms to malignant histiocytic sarcoma. Bernese Mountain Dogs and Flat-Coated Retrievers are notably predisposed.",
    descriptionJa:
      "免疫細胞の一種である組織球が異常に増殖する疾患群で、反応性の炎症性のものから悪性の組織球肉腫までを含む。バーニーズ・マウンテン・ドッグやフラットコーテッド・レトリーバーで特に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/tumors-of-the-skin-and-soft-tissues/lymphocytic-histiocytic-and-related-cutaneous-tumors-in-animals#Tumors-with-Histiocytic-Differentiation_v3281475",
    sourceTitleEn: "Lymphocytic, Histiocytic, and Related Cutaneous Tumors in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jstage.jst.go.jp/article/jjvd/12/1/12_1_7/_article/-char/ja/",
    sourceTitleJa: "バーニーズ・マウンテン・ドッグの全身性組織球症の1例",
    sourceSiteNameJa: "獣医臨床皮膚科",
  },
  {
    slug: "familial-shar-pei-fever",
    nameEn: "Familial Shar-Pei Fever",
    nameJa: "家族性シャー・ペイ熱",
    kana: "カゾクセイシャー・ペイネツ",
    descriptionEn:
      "An inherited autoinflammatory disorder of the Shar-Pei that causes recurrent episodes of fever, often with swelling of the hocks or muzzle. Affected dogs are at risk of developing amyloidosis, particularly in the kidneys.",
    descriptionJa:
      "シャー・ペイに見られる遺伝性の自己炎症性疾患で、飛節やマズルの腫れを伴う発熱を繰り返す。発症犬は特に腎臓でのアミロイドーシスを起こす危険がある。",
    sourceUrlEn: "https://www.merckvetmanual.com/immune-system/immunologic-diseases/shar-pei-fever",
    sourceTitleEn: "Shar-Pei Fever",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "amyloidosis",
    nameEn: "Amyloidosis",
    nameJa: "アミロイドーシス",
    kana: "アミロイドーシス",
    descriptionEn:
      "A condition in which abnormal insoluble proteins called amyloid are deposited in organs, most often the kidneys or liver, gradually impairing their function. Familial forms occur in the Shar-Pei.",
    descriptionJa:
      "アミロイドと呼ばれる異常な不溶性たんぱく質が臓器、特に腎臓や肝臓に沈着し、徐々にその機能を損なう疾患。家族性のものはシャー・ペイに見られる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/disorders-affecting-multiple-body-systems-of-dogs/amyloidosis-in-dogs",
    sourceTitleEn: "Amyloidosis in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "uveodermatologic-syndrome",
    nameEn: "Uveodermatologic Syndrome",
    nameJa: "ぶどう膜皮膚症候群（VKH様症候群）",
    kana: "ブドウマクヒフショウコウグン",
    descriptionEn:
      "An immune-mediated disease in which the body attacks pigment-producing cells, causing severe inflammation inside the eyes and loss of pigment on the nose, lips and eyelids. Without prompt care it can lead to blindness. Common in Akitas and Siberian Huskies.",
    descriptionJa:
      "免疫系が色素を作る細胞を攻撃する免疫介在性の疾患で、眼内の重いぶどう膜炎と、鼻・唇・まぶたの色素脱失を引き起こし、早期の対応がなければ失明に至ることがある。秋田犬やシベリアン・ハスキーに多い。",
    sourceUrlEn: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12327478/",
    sourceTitleEn:
      "Uveodermatological syndrome in dogs: A review of diagnosis, management, and ophthalmic patient needs",
    sourceSiteNameEn: "PubMed Central",
    sourceUrlJa: "https://jvma-vet.jp/mag/06701/c1.pdf",
    sourceTitleJa: "眼球病変の免疫組織化学的検索を実施したぶどう膜皮膚症候群の秋田犬の1例",
    sourceSiteNameJa: "日本獣医師会雑誌",
  },
  {
    slug: "pemphigus-foliaceus",
    nameEn: "Pemphigus Foliaceus",
    nameJa: "落葉状天疱瘡",
    kana: "ラクヨウジョウテンポウソウ",
    descriptionEn:
      "An autoimmune skin disease in which the immune system attacks connections between skin cells, causing pustules, crusts and hair loss, typically on the face, ears and footpads. Akitas and Chow Chows are predisposed.",
    descriptionJa:
      "免疫系が皮膚細胞同士の結合を攻撃する自己免疫性の皮膚疾患で、主に顔、耳、肉球に膿疱、かさぶた、脱毛を生じる。秋田犬やチャウ・チャウで起こりやすい。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/immune-disorders-of-dogs/disorders-involving-cytotoxic-antibodies-type-ii-reactions-in-dogs#v3204853",
    sourceTitleEn: "Disorders Involving Cytotoxic Antibodies (Type II Reactions) in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://jvma-vet.jp/mag/05501/sou-inu1.htm",
    sourceTitleJa: "犬の天疱瘡自己抗体の標的抗原",
    sourceSiteNameJa: "日本獣医師会雑誌",
  },
  // ── Endocrine ───────────────────────────────────────────
  {
    slug: "hypothyroidism",
    nameEn: "Hypothyroidism",
    nameJa: "甲状腺機能低下症",
    kana: "コウジョウセンキノウテイカショウ",
    descriptionEn:
      "A hormonal disorder in which the thyroid gland produces too little hormone, slowing metabolism and causing lethargy, weight gain, hair loss and skin problems. Most common in medium to large breeds such as Golden Retrievers and Dobermann Pinschers.",
    descriptionJa:
      "甲状腺ホルモンの分泌が不足して代謝が低下する内分泌疾患で、元気消失、体重増加、脱毛、皮膚トラブルなどを引き起こす。ゴールデン・レトリーバーやドーベルマンなど中型〜大型犬に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/endocrine-system/the-thyroid-gland/hypothyroidism-in-animals",
    sourceTitleEn: "Hypothyroidism in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/4010.html",
    sourceTitleJa: "犬の甲状腺機能低下症って？ 症状や原因、治療法を解説",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "diabetes-mellitus",
    nameEn: "Diabetes Mellitus",
    nameJa: "糖尿病",
    kana: "トウニョウビョウ",
    descriptionEn:
      "A metabolic disorder in which the body cannot produce or respond to insulin properly, causing persistently high blood sugar, increased thirst and urination, and weight loss. Most often seen in middle-aged to older dogs.",
    descriptionJa:
      "インスリンの分泌不足や作用低下により血糖値が慢性的に高くなり、多飲多尿や体重減少を引き起こす代謝性疾患。中高齢の犬に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/endocrine-system/the-pancreas/diabetes-mellitus-in-dogs-and-cats",
    sourceTitleEn: "Diabetes Mellitus in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/2526.html",
    sourceTitleJa: "犬の糖尿病とは？ 症状や治療法について",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "addisons-disease",
    nameEn: "Addison's Disease",
    nameJa: "アジソン病（副腎皮質機能低下症）",
    kana: "アジソンビョウ",
    descriptionEn:
      "An endocrine disorder in which the adrenal glands produce too little cortisol and often aldosterone, causing lethargy, vomiting, weakness, and in severe cases a life-threatening crisis. Most common in young to middle-aged dogs.",
    descriptionJa:
      "副腎皮質からのコルチゾールやアルドステロンの分泌が不足し、元気消失・嘔吐・脱力を招き、重症例では命に関わる急性発作を起こす内分泌疾患。若齢から中年齢の犬に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/endocrine-system/the-adrenal-glands/addison-disease-hypoadrenocorticism-in-animals",
    sourceTitleEn: "Addison Disease (Hypoadrenocorticism) in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jstage.jst.go.jp/article/jvma1951/52/11/52_11_711/_article/-char/ja/",
    sourceTitleJa:
      "ヒドロコルチゾンと低用量の酢酸フルドロコルチゾンで維持された犬の原発性副腎皮質機能低下症の1例",
    sourceSiteNameJa: "日本獣医師会雑誌",
  },
  {
    slug: "hypoglycemia",
    nameEn: "Hypoglycemia",
    nameJa: "低血糖症",
    kana: "テイケットウショウ",
    descriptionEn:
      "A condition in which blood sugar falls abnormally low, causing weakness, trembling, disorientation, and in severe cases seizures. Puppies of toy breeds are particularly prone.",
    descriptionJa:
      "血糖値が異常に低下し、脱力・震え・ふらつき、重症例では発作を引き起こす状態。超小型犬の子犬に起こりやすい。",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/4059.html",
    sourceTitleJa: "犬の低血糖症ってどんな病気？原因や症状、対策法まで解説！",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "endocrine-disease",
    nameEn: "Endocrine Disease",
    nameJa: "内分泌疾患",
    kana: "ナイブンピツシッカン",
    descriptionEn:
      "A general term for disorders of the hormone-producing glands, such as the thyroid, adrenal glands, and pancreas, in which hormone excess or deficiency disrupts metabolism and many body systems.",
    descriptionJa:
      "甲状腺・副腎・膵臓などホルモンを分泌する器官の異常の総称。ホルモンの過剰や不足により代謝をはじめ全身のさまざまな機能に影響が及ぶ。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/hormonal-disorders-of-dogs/introduction-to-hormonal-disorders-of-dogs",
    sourceTitleEn: "Introduction to Hormonal Disorders of Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  // ── Digestive ───────────────────────────────────────────
  {
    slug: "gastric-dilatation-volvulus",
    nameEn: "Gastric Dilatation-Volvulus",
    nameJa: "胃拡張・胃捻転症候群",
    kana: "イカクチョウ・イネンテンショウコウグン",
    descriptionEn:
      "A life-threatening emergency in which the stomach fills with gas and twists on itself, cutting off blood supply and causing shock. Large and giant breeds with deep chests are most at risk.",
    descriptionJa:
      "胃がガスで膨張してねじれ、血流が遮断されてショック状態に陥る緊急性の高い疾患。胸の深い大型・超大型犬に多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/gastric-dilatation-volvulus/",
    sourceTitleEn: "Gastric Dilatation-Volvulus",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/4683.html",
    sourceTitleJa: "犬の胃捻転ってどんな病気？原因や症状、対策法まで解説！",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "exocrine-pancreatic-insufficiency",
    nameEn: "Exocrine Pancreatic Insufficiency",
    nameJa: "膵外分泌不全",
    kana: "スイガイブンピツフゼン",
    descriptionEn:
      "A condition in which the pancreas produces too few digestive enzymes, leading to poor digestion, weight loss despite a good appetite, and large, fatty stools. German Shepherd Dogs are notably predisposed.",
    descriptionJa:
      "膵臓から分泌される消化酵素が不足し、消化不良を起こして食欲があるのに痩せ、量の多い脂肪便が出る疾患。ジャーマン・シェパード・ドッグに多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/digestive-system/the-exocrine-pancreas/exocrine-pancreatic-insufficiency-in-dogs-and-cats",
    sourceTitleEn: "Exocrine Pancreatic Insufficiency in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "pancreatitis",
    nameEn: "Pancreatitis",
    nameJa: "膵炎",
    kana: "スイエン",
    descriptionEn:
      "Inflammation of the pancreas that can be acute or chronic, causing vomiting, abdominal pain, and loss of appetite. Miniature Schnauzers and other small breeds are commonly affected.",
    descriptionJa:
      "膵臓に急性または慢性の炎症が起こり、嘔吐や腹痛、食欲不振を引き起こす疾患。ミニチュア・シュナウザーなどの小型犬に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/digestive-system/the-exocrine-pancreas/pancreatitis-in-dogs-and-cats",
    sourceTitleEn: "Pancreatitis in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/2775.html",
    sourceTitleJa: "何度も吐く、お腹が痛そうなのは膵炎の可能性。症状や治療法を解説",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "inflammatory-bowel-disease",
    nameEn: "Inflammatory Bowel Disease",
    nameJa: "炎症性腸疾患",
    kana: "エンショウセイチョウシッカン",
    descriptionEn:
      "A group of chronic disorders in which inflammatory cells infiltrate the lining of the gastrointestinal tract, causing persistent vomiting, diarrhea, and weight loss.",
    descriptionJa:
      "消化管の粘膜に炎症細胞が浸潤する慢性疾患の総称。持続的な嘔吐や下痢、体重減少を引き起こす。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/digestive-disorders-of-dogs/disorders-of-the-stomach-and-intestines-in-dogs#v3202599",
    sourceTitleEn: "Disorders of the Stomach and Intestines in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/5406.html",
    sourceTitleJa: "犬の慢性腸症。初期症状は？ 治療法は？",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "protein-losing-enteropathy",
    nameEn: "Protein-Losing Enteropathy",
    nameJa: "蛋白漏出性腸症",
    kana: "タンパクロウシュツセイチョウショウ",
    descriptionEn:
      "A syndrome in which excessive protein leaks from the blood into the intestine, lowering blood protein levels and causing diarrhea, weight loss, and fluid buildup in the abdomen or limbs.",
    descriptionJa:
      "腸から血中の蛋白質が過剰に漏れ出し、低蛋白血症となって下痢や体重減少、腹水やむくみを引き起こす症候群。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/digestive-disorders-of-dogs/disorders-of-the-stomach-and-intestines-in-dogs#v3202599",
    sourceTitleEn: "Disorders of the Stomach and Intestines in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jstage.jst.go.jp/article/jvma1951/58/4/58_4_257/_article/-char/ja/",
    sourceTitleJa: "免疫抑制剤を中心とした治療を試みた蛋白喪失性腸症の犬の1例",
    sourceSiteNameJa: "日本獣医師会雑誌",
  },
  {
    slug: "chronic-atrophic-gastritis",
    nameEn: "Chronic Atrophic Gastritis",
    nameJa: "慢性萎縮性胃炎",
    kana: "マンセイイシュクセイイエン",
    descriptionEn:
      "A long-standing inflammation of the stomach in which the gastric lining thins and its glands are lost, causing intermittent vomiting and poor appetite.",
    descriptionJa:
      "胃の慢性的な炎症により粘膜が薄くなり胃腺が失われる疾患。断続的な嘔吐や食欲不振を引き起こす。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/digestive-system/diseases-of-the-stomach-in-small-animals/gastritis-in-small-animals#Chronic-Gastritis_v3266486",
    sourceTitleEn: "Gastritis in Small Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "lundehund-syndrome",
    nameEn: "Lundehund Syndrome",
    nameJa: "ルンデフンド症候群",
    kana: "ルンデフンドショウコウグン",
    descriptionEn:
      "A complex of gastrointestinal disorders, including protein-losing enteropathy and lymphangiectasia, that causes diarrhea, weight loss, and fluid accumulation. It is characteristic of the Norwegian Lundehund.",
    descriptionJa:
      "蛋白漏出性腸症やリンパ管拡張症などが複合した消化器疾患で、下痢や体重減少、腹水などを引き起こす。ノルウェジアン・ルンデフンドに特有の疾患。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/digestive-system/diseases-of-the-stomach-in-small-animals/gastritis-in-small-animals#Chronic-Gastritis_v3266486",
    sourceTitleEn: "Gastritis in Small Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "portosystemic-shunt",
    nameEn: "Portosystemic Shunt",
    nameJa: "門脈体循環シャント",
    kana: "モンミャクタイジュンカンシャント",
    descriptionEn:
      "An abnormal blood vessel that lets blood from the intestines bypass the liver, so toxins are not filtered, causing poor growth and neurological signs. Congenital shunts are common in small breeds such as Yorkshire Terriers.",
    descriptionJa:
      "腸からの血液が肝臓を経由せずに全身へ流れる異常血管により、毒素が解毒されず発育不良や神経症状を引き起こす疾患。先天性のものはヨークシャー・テリアなどの小型犬に多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/portosystemic-shunts/",
    sourceTitleEn: "Portosystemic Shunts",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa:
      "https://www.jstage.jst.go.jp/article/dobutsurinshoigaku/21/4/21_157/_article/-char/ja/",
    sourceTitleJa: "外科療法を施した肝外型門脈体循環シャント罹患犬55例の臨床と病理",
    sourceSiteNameJa: "動物臨床医学",
  },
  {
    slug: "liver-disease",
    nameEn: "Liver Disease",
    nameJa: "肝疾患",
    kana: "カンシッカン",
    descriptionEn:
      "A general term for disorders affecting the liver, including inflammation, vascular anomalies, and storage disorders, which impair detoxification and metabolism and may cause jaundice, vomiting, and lethargy.",
    descriptionJa:
      "炎症や血管の異常、物質の蓄積など肝臓に生じる疾患の総称。解毒や代謝の機能が損なわれ、黄疸や嘔吐、元気消失などを引き起こす。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/digestive-disorders-of-dogs/disorders-of-the-liver-and-gallbladder-in-dogs",
    sourceTitleEn: "Disorders of the Liver and Gallbladder in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jstage.jst.go.jp/article/jpan1998/6/3/6_147/_article/-char/ja/",
    sourceTitleJa: "肝疾患と栄養",
    sourceSiteNameJa: "ペット栄養学会誌",
  },
  {
    slug: "chronic-hepatitis",
    nameEn: "Chronic Hepatitis",
    nameJa: "慢性肝炎",
    kana: "マンセイカンエン",
    descriptionEn:
      "Long-term inflammation of the liver that gradually damages liver cells and can progress to fibrosis and cirrhosis, often with vague signs until advanced. Several breeds, including Dobermanns and Labrador Retrievers, are predisposed.",
    descriptionJa:
      "肝臓に長期的な炎症が続いて肝細胞が徐々に障害され、線維化や肝硬変へ進行しうる疾患。進行するまで症状がはっきりしないことが多い。ドーベルマンやラブラドール・レトリーバーなどに多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/digestive-system/hepatic-diseases-of-small-animals/canine-chronic-hepatitis",
    sourceTitleEn: "Canine Chronic Hepatitis",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.anicom-sompo.co.jp/inu/2671.html",
    sourceTitleJa: "犬の肝炎とは？ 原因や症状、治療法について徹底解説！",
    sourceSiteNameJa: "犬との暮らし大百科",
  },
  {
    slug: "copper-associated-hepatopathy",
    nameEn: "Copper-Associated Hepatopathy",
    nameJa: "銅蓄積性肝障害",
    kana: "ドウチクセキセイカンショウガイ",
    descriptionEn:
      "A liver disorder in which copper accumulates abnormally in liver cells, causing inflammation and progressive liver damage. It is well known as an inherited condition in Bedlington Terriers.",
    descriptionJa:
      "肝細胞に銅が異常に蓄積し、炎症と進行性の肝障害を引き起こす疾患。ベドリントン・テリアの遺伝性疾患としてよく知られる。",
    sourceUrlEn:
      "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/copper-hepatopathy-and-dietary-management",
    sourceTitleEn: "Copper hepatopathy and dietary management",
    sourceSiteNameEn: "Cornell University College of Veterinary Medicine",
    sourceUrlJa:
      "https://www.jstage.jst.go.jp/article/dobutsurinshoigaku/32/4/32_141/_article/-char/ja",
    sourceTitleJa: "日本で発生したダルメシアンの銅関連性肝炎7症例の臨床的特徴",
    sourceSiteNameJa: "動物臨床医学",
  },
  {
    slug: "gallbladder-mucocele",
    nameEn: "Gallbladder Mucocele",
    nameJa: "胆嚢粘液嚢腫",
    kana: "タンノウネンエキノウシュ",
    descriptionEn:
      "A condition in which thick mucus builds up in the gallbladder, obstructing bile flow and risking gallbladder rupture. Shetland Sheepdogs and Miniature Schnauzers are commonly affected.",
    descriptionJa:
      "胆嚢内に粘稠な粘液が貯留して胆汁の流れを妨げ、胆嚢破裂の危険もある疾患。シェットランド・シープドッグやミニチュア・シュナウザーに多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/gallbladder-mucocele/",
    sourceTitleEn: "Gallbladder Mucocele",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa:
      "https://www.jstage.jst.go.jp/article/dobutsurinshoigaku/16/1/16_1_15/_article/-char/ja/",
    sourceTitleJa: "胆嚢粘液嚢腫の犬5症例でみられた臨床的特徴と予後",
    sourceSiteNameJa: "動物臨床医学",
  },
  {
    slug: "cholangitis",
    nameEn: "Cholangitis",
    nameJa: "胆管炎",
    kana: "タンカンエン",
    descriptionEn:
      "Inflammation of the bile ducts, often due to bacterial infection, which can cause fever, vomiting, abdominal pain, and jaundice.",
    descriptionJa:
      "細菌感染などにより胆管に炎症が起こる疾患。発熱や嘔吐、腹痛、黄疸を引き起こすことがある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/digestive-system/hepatic-diseases-of-small-animals/canine-cholangiohepatitis",
    sourceTitleEn: "Canine Cholangiohepatitis",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "anal-sac-disease",
    nameEn: "Anal Sac Disease",
    nameJa: "肛門嚢疾患",
    kana: "コウモンノウシッカン",
    descriptionEn:
      "Disorders of the scent glands beside the anus, including impaction, infection, and abscess, causing scooting, licking, and discomfort. Small breeds are commonly affected.",
    descriptionJa:
      "肛門の両脇にある肛門嚢に分泌物の貯留や感染、膿瘍が起こる疾患。お尻を床にこすりつける、舐めるなどの不快感を示す。小型犬に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/digestive-system/diseases-of-the-rectum-and-anus/anal-sac-disease-in-dogs-and-cats",
    sourceTitleEn: "Anal Sac Disease in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jbvp.org/family/dog/urology/05.html",
    sourceTitleJa: "肛門嚢炎",
    sourceSiteNameJa: "日本臨床獣医学フォーラム",
  },
  {
    slug: "cleft-palate",
    nameEn: "Cleft Palate",
    nameJa: "口蓋裂",
    kana: "コウガイレツ",
    descriptionEn:
      "A congenital defect in which the roof of the mouth fails to close, leaving an opening into the nasal cavity that causes nursing difficulty and aspiration pneumonia. Brachycephalic breeds are more often affected.",
    descriptionJa:
      "口蓋が閉鎖せずに口腔と鼻腔がつながったまま生まれる先天異常。哺乳困難や誤嚥性肺炎を引き起こす。短頭種に多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/cleft-palate/",
    sourceTitleEn: "Cleft Palate",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
  },
  {
    slug: "bronchoesophageal-fistula",
    nameEn: "Bronchoesophageal Fistula",
    nameJa: "気管支食道瘻",
    kana: "キカンシショクドウロウ",
    descriptionEn:
      "An abnormal connection between the esophagus and a bronchus, either congenital or caused by a foreign body, allowing food and liquid into the airways and causing coughing after eating and pneumonia.",
    descriptionJa:
      "先天的または異物などが原因で食道と気管支の間に異常な交通が生じ、飲食物が気道へ流れ込んで食後の咳や肺炎を引き起こす疾患。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/digestive-system/diseases-of-the-esophagus-in-small-animals/bronchoesophageal-fistula-in-small-animals",
    sourceTitleEn: "Bronchoesophageal Fistula in Small Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "umbilical-hernia",
    nameEn: "Umbilical Hernia",
    nameJa: "臍ヘルニア",
    kana: "サイヘルニア",
    descriptionEn:
      "A congenital opening in the abdominal wall at the navel through which fat or abdominal contents protrude as a soft swelling. Small hernias are often harmless, but larger ones can trap intestine.",
    descriptionJa:
      "へその部分の腹壁が閉じきらず、脂肪や腹腔内臓器が柔らかい膨らみとして突出する先天性疾患。小さいものは問題ないことが多いが、大きいものは腸が嵌頓するおそれがある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/digestive-system/congenital-and-inherited-anomalies-involving-the-digestive-system/hernias-in-animals",
    sourceTitleEn: "Hernias in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/umbilical-hernia",
    sourceTitleJa: "臍ヘルニア",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "abdominal-hernia",
    nameEn: "Abdominal Hernia",
    nameJa: "腹壁ヘルニア",
    kana: "フクヘキヘルニア",
    descriptionEn:
      "A defect in the abdominal wall, congenital or caused by trauma, through which abdominal organs or fat protrude beneath the skin, with a risk of trapping and damaging the protruding tissue.",
    descriptionJa:
      "先天的または外傷により腹壁に欠損が生じ、腹腔内の臓器や脂肪が皮下へ突出する疾患。突出した組織が嵌頓して障害を受けるおそれがある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/digestive-system/congenital-and-inherited-anomalies-involving-the-digestive-system/hernias-in-animals",
    sourceTitleEn: "Hernias in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  // ── Dental ──────────────────────────────────────────────
  {
    slug: "dental-disease",
    nameEn: "Dental Disease",
    nameJa: "歯科疾患",
    kana: "シカシッカン",
    descriptionEn:
      "A general term for disorders of the teeth and surrounding tissues, including periodontal disease, tooth fractures, and developmental abnormalities, which can cause pain, tooth loss, and difficulty eating.",
    descriptionJa:
      "歯周病や歯の破折、歯の形成異常など、歯とその周囲組織に生じる疾患の総称。痛みや歯の脱落、食べにくさを引き起こす。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/digestive-disorders-of-dogs/dental-disorders-of-dogs",
    sourceTitleEn: "Dental Disorders of Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/periodontal-disease",
    sourceTitleJa: "歯周病",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "periodontal-disease",
    nameEn: "Periodontal Disease",
    nameJa: "歯周病",
    kana: "シシュウビョウ",
    descriptionEn:
      "Inflammation and infection of the gums and tooth-supporting structures caused by plaque and tartar buildup, leading to bad breath, gum recession, and tooth loss. Small and toy breeds are especially prone.",
    descriptionJa:
      "歯垢や歯石の蓄積により歯肉や歯を支える組織に炎症と感染が起こり、口臭や歯肉の後退、歯の脱落を招く疾患。小型・超小型犬に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/digestive-system/dentistry-in-small-animals/periodontal-disease-in-small-animals",
    sourceTitleEn: "Periodontal Disease in Small Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/periodontal-disease",
    sourceTitleJa: "歯周病",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "dental-abnormalities",
    nameEn: "Dental Abnormalities",
    nameJa: "歯の異常",
    kana: "ハノイジョウ",
    descriptionEn:
      "A group of developmental abnormalities of the teeth, such as missing teeth, extra teeth, malformed teeth, and malocclusion, which can affect chewing and oral health.",
    descriptionJa:
      "歯の欠如や過剰歯、形態異常、不正咬合など、歯の発生・形成に関わる異常の総称。咀嚼や口腔の健康に影響することがある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/digestive-system/dentistry-in-small-animals/developmental-abnormalities-of-the-mouth-and-dentition-in-small-animals",
    sourceTitleEn: "Developmental Abnormalities of the Mouth and Dentition in Small Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "retained-deciduous-teeth",
    nameEn: "Retained Deciduous Teeth",
    nameJa: "乳歯遺残",
    kana: "ニュウシイザン",
    descriptionEn:
      "A condition in which baby teeth fail to fall out when the adult teeth erupt, causing crowding, misaligned teeth, and plaque buildup. Common in small and toy breeds.",
    descriptionJa:
      "永久歯が生えても乳歯が抜けずに残り、歯の密集や歯並びの異常、歯垢の蓄積を招く状態。小型・超小型犬に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/digestive-system/congenital-and-inherited-anomalies-involving-the-digestive-system/congenital-and-inherited-anomalies-of-the-teeth-in-animals",
    sourceTitleEn: "Congenital and Inherited Anomalies of the Teeth in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/persistent-deciduous-teeth",
    sourceTitleJa: "乳歯遺残",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  // ── Urinary ─────────────────────────────────────────────
  {
    slug: "kidney-disease",
    nameEn: "Kidney Disease",
    nameJa: "腎臓病",
    kana: "ジンゾウビョウ",
    descriptionEn:
      "A general term for disorders that impair kidney function, including congenital, inflammatory, and age-related conditions, leading to waste buildup, increased thirst and urination, and weight loss.",
    descriptionJa:
      "先天性、炎症性、加齢性などにより腎臓の機能が損なわれる疾患の総称。老廃物の蓄積や多飲多尿、体重減少を引き起こす。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/kidney-and-urinary-tract-disorders-of-dogs/chronic-kidney-disease-in-dogs",
    sourceTitleEn: "Chronic Kidney Disease in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jbvp.org/family/dog/urology/02.html",
    sourceTitleJa: "腎不全",
    sourceSiteNameJa: "日本臨床獣医学フォーラム",
  },
  {
    slug: "renal-dysplasia",
    nameEn: "Renal Dysplasia",
    nameJa: "腎異形成",
    kana: "ジンイケイセイ",
    descriptionEn:
      "A congenital condition in which the kidneys develop abnormally, leading to kidney failure at a young age with increased thirst, poor growth, and vomiting.",
    descriptionJa:
      "腎臓が正常に発育しない先天性疾患。若齢で腎不全に陥り、多飲多尿や発育不良、嘔吐などを引き起こす。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/urinary-system/congenital-and-inherited-anomalies-of-the-urinary-system/renal-anomalies-in-animals",
    sourceTitleEn: "Renal Anomalies in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "protein-losing-nephropathy",
    nameEn: "Protein-Losing Nephropathy",
    nameJa: "蛋白漏出性腎症",
    kana: "タンパクロウシュツセイジンショウ",
    descriptionEn:
      "A kidney disorder, usually involving the glomeruli, in which protein leaks into the urine, lowering blood protein levels and potentially progressing to kidney failure. Soft Coated Wheaten Terriers are notably predisposed.",
    descriptionJa:
      "主に糸球体の障害により尿中へ蛋白質が漏れ出し、低蛋白血症を招いて腎不全へ進行しうる疾患。ソフトコーテッド・ウィートン・テリアに多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/urinary-system/noninfectious-diseases-of-the-urinary-system-in-small-animals/glomerular-disease-in-dogs-and-cats",
    sourceTitleEn: "Glomerular Disease in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/glomerulonephritis",
    sourceTitleJa: "糸球体腎炎",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "fanconi-syndrome",
    nameEn: "Fanconi Syndrome",
    nameJa: "ファンコーニ症候群",
    kana: "ファンコーニショウコウグン",
    descriptionEn:
      "A disorder of the kidney tubules in which glucose, electrolytes, and other nutrients are lost in the urine, causing increased thirst, weight loss, and eventual kidney failure. It is best known as an inherited condition in Basenjis.",
    descriptionJa:
      "腎尿細管の再吸収機能が障害され、糖や電解質などの栄養素が尿中に失われる疾患。多飲多尿や体重減少を招き、やがて腎不全に至る。バセンジーの遺伝性疾患として知られる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/urinary-system/noninfectious-diseases-of-the-urinary-system-in-small-animals/renal-tubular-defects-in-dogs-and-cats",
    sourceTitleEn: "Renal Tubular Defects in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa:
      "https://www.jstage.jst.go.jp/article/dobutsurinshoigaku/19/1/19_1_21/_article/-char/ja/",
    sourceTitleJa: "重炭酸療法を行ったファンコーニ症候群のバセンジーの1例",
    sourceSiteNameJa: "動物臨床医学",
  },
  {
    slug: "urolithiasis",
    nameEn: "Urolithiasis",
    nameJa: "尿石症",
    kana: "ニョウセキショウ",
    descriptionEn:
      "The formation of mineral stones in the kidneys, bladder, or urethra, causing blood in the urine, straining, and potentially life-threatening urinary obstruction. Some breeds are predisposed to specific stone types.",
    descriptionJa:
      "腎臓や膀胱、尿道にミネラルの結石ができ、血尿や排尿困難、命に関わる尿路閉塞を引き起こす疾患。犬種により特定の結石ができやすい。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/urinary-system/urolithiasis-in-small-animals/urolithiasis-in-dogs",
    sourceTitleEn: "Urolithiasis in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/urolithiasis",
    sourceTitleJa: "尿石症",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "cystitis",
    nameEn: "Cystitis",
    nameJa: "膀胱炎",
    kana: "ボウコウエン",
    descriptionEn:
      "Inflammation of the bladder, most often caused by bacterial infection, resulting in frequent urination, straining, and blood in the urine. Female dogs are more commonly affected.",
    descriptionJa:
      "主に細菌感染により膀胱に炎症が起こり、頻尿や排尿困難、血尿を引き起こす疾患。雌に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/urinary-system/infectious-diseases-of-the-urinary-system-in-small-animals/bacterial-cystitis-in-small-animals",
    sourceTitleEn: "Bacterial Cystitis in Small Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jbvp.org/family/dog/urology/03.html",
    sourceTitleJa: "膀胱炎",
    sourceSiteNameJa: "日本臨床獣医学フォーラム",
  },
  // ── Respiratory ─────────────────────────────────────────
  {
    slug: "brachycephalic-obstructive-airway-syndrome",
    nameEn: "Brachycephalic Obstructive Airway Syndrome",
    nameJa: "短頭種気道症候群",
    kana: "タントウシュキドウショウコウグン",
    descriptionEn:
      "A combination of upper airway abnormalities, such as narrow nostrils and an elongated soft palate, that obstructs breathing and causes snoring, exercise intolerance, and heat intolerance. Affects short-nosed breeds.",
    descriptionJa:
      "外鼻孔狭窄や軟口蓋過長などの上気道の異常が重なって呼吸が妨げられ、いびきや運動不耐性、暑さへの弱さを引き起こす症候群。短頭種に多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/brachycephalic-syndrome/",
    sourceTitleEn: "Brachycephalic Syndrome",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/bas",
    sourceTitleJa: "短頭種気道症候群",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "elongated-soft-palate",
    nameEn: "Elongated Soft Palate",
    nameJa: "軟口蓋過長症",
    kana: "ナンコウガイカチョウショウ",
    descriptionEn:
      "A condition in which the soft palate is too long and partially blocks the entrance to the larynx, causing snoring, noisy breathing, and breathing difficulty. Common in brachycephalic breeds.",
    descriptionJa:
      "軟口蓋が長すぎて喉頭の入口を部分的に塞ぎ、いびきや喘鳴、呼吸困難を引き起こす疾患。短頭種に多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/brachycephalic-syndrome/",
    sourceTitleEn: "Brachycephalic Syndrome",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/elongated-soft-palate",
    sourceTitleJa: "軟口蓋過長症",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "stenotic-nares",
    nameEn: "Stenotic Nares",
    nameJa: "外鼻孔狭窄",
    kana: "ガイビコウキョウサク",
    descriptionEn:
      "A congenital narrowing of the nostrils that restricts airflow through the nose, forcing mouth breathing and contributing to breathing difficulty. Common in brachycephalic breeds.",
    descriptionJa:
      "生まれつき外鼻孔が狭く鼻からの空気の流れが制限され、口呼吸や呼吸困難の原因となる疾患。短頭種に多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/brachycephalic-syndrome/",
    sourceTitleEn: "Brachycephalic Syndrome",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/nostril-stenosis",
    sourceTitleJa: "外鼻孔狭窄症",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "tracheal-collapse",
    nameEn: "Tracheal Collapse",
    nameJa: "気管虚脱",
    kana: "キカンキョダツ",
    descriptionEn:
      "A progressive weakening of the cartilage rings of the windpipe that causes the trachea to flatten, producing a characteristic honking cough and breathing difficulty. Common in toy and small breeds.",
    descriptionJa:
      "気管の軟骨が弱くなって気管が扁平につぶれ、ガーガーという特徴的な咳や呼吸困難を引き起こす進行性の疾患。超小型・小型犬に多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/tracheal-collapse/",
    sourceTitleEn: "Tracheal Collapse",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/tracheal-collapse",
    sourceTitleJa: "気管虚脱",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "norwich-terrier-upper-airway-syndrome",
    nameEn: "Norwich Terrier Upper Airway Syndrome",
    nameJa: "ノーリッチ・テリア上気道症候群",
    kana: "ノーリッチ・テリアジョウキドウショウコウグン",
    descriptionEn:
      "An inherited upper airway disorder of Norwich Terriers involving a narrowed larynx and related abnormalities, causing noisy breathing, exercise intolerance, and breathing difficulty.",
    descriptionJa:
      "ノーリッチ・テリアにみられる遺伝性の上気道疾患で、喉頭の狭窄などの異常により喘鳴や運動不耐性、呼吸困難を引き起こす。",
    sourceUrlEn: "https://www.akcchf.org/clinical-corner/recognizing-norwich-terrier/",
    sourceTitleEn: "Recognizing Norwich Terrier Upper Airway Syndrome",
    sourceSiteNameEn: "AKC Canine Health Foundation",
  },
  {
    slug: "respiratory-disease",
    nameEn: "Respiratory Disease",
    nameJa: "呼吸器疾患",
    kana: "コキュウキシッカン",
    descriptionEn:
      "A general term for disorders affecting the airways and lungs, including structural abnormalities, infections, and inflammatory conditions, which can cause coughing, noisy breathing, and breathing difficulty.",
    descriptionJa:
      "構造的な異常や感染症、炎症など、気道や肺に生じる疾患の総称。咳や喘鳴、呼吸困難を引き起こす。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/respiratory-system/respiratory-diseases-of-small-animals/overview-of-respiratory-diseases-of-dogs-and-cats",
    sourceTitleEn: "Overview of Respiratory Diseases of Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jbvp.org/family/dog/respiratory/03.html",
    sourceTitleJa: "気管と気管支の病気",
    sourceSiteNameJa: "日本臨床獣医学フォーラム",
  },
  // ── Skin ────────────────────────────────────────────────
  {
    slug: "allergies",
    nameEn: "Allergies",
    nameJa: "アレルギー",
    kana: "アレルギー",
    descriptionEn:
      "A general term for excessive immune reactions to substances such as pollen, dust mites, food, or flea saliva, most often causing itchy skin, ear inflammation, and sometimes digestive upset.",
    descriptionJa:
      "花粉やハウスダストマイト、食物、ノミの唾液などに対して免疫が過剰に反応する状態の総称。主に皮膚のかゆみや外耳炎、ときに消化器症状を引き起こす。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/skin-disorders-of-dogs/allergies-in-dogs",
    sourceTitleEn: "Allergies in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "atopic-dermatitis",
    nameEn: "Atopic Dermatitis",
    nameJa: "アトピー性皮膚炎",
    kana: "アトピーセイヒフエン",
    descriptionEn:
      "A chronic, inherited tendency to develop allergic skin inflammation in response to environmental allergens, causing itching on the face, paws, ears, and underside. Breeds such as Shiba Inu, Labrador Retrievers, and terriers are predisposed.",
    descriptionJa:
      "環境中のアレルゲンに対してアレルギー性の皮膚炎を起こしやすい遺伝的素因による慢性疾患。顔や足先、耳、腹部などにかゆみが生じる。柴犬やラブラドール・レトリーバー、テリア種などに多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/atopic-skin-conditions-in-dogs-and-cats/atopic-dermatitis-in-dogs",
    sourceTitleEn: "Atopic Dermatitis in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jbvp.org/family/dog/skin/01.html",
    sourceTitleJa: "アトピー",
    sourceSiteNameJa: "日本臨床獣医学フォーラム",
  },
  {
    slug: "flea-allergy-dermatitis",
    nameEn: "Flea Allergy Dermatitis",
    nameJa: "ノミアレルギー性皮膚炎",
    kana: "ノミアレルギーセイヒフエン",
    descriptionEn:
      "An allergic skin reaction to proteins in flea saliva, in which even a few bites cause intense itching, hair loss, and scabs, typically around the lower back and tail base.",
    descriptionJa:
      "ノミの唾液に含まれる成分に対するアレルギー反応で、少数の吸血でも強いかゆみや脱毛、かさぶたを生じる皮膚炎。腰背部から尾の付け根に多くみられる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/fleas-and-flea-allergy-dermatitis/flea-allergy-dermatitis-in-dogs-and-cats",
    sourceTitleEn: "Flea Allergy Dermatitis in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jbvp.org/family/dog/skin/03.html",
    sourceTitleJa: "ノミアレルギー",
    sourceSiteNameJa: "日本臨床獣医学フォーラム",
  },
  {
    slug: "dermatitis",
    nameEn: "Dermatitis",
    nameJa: "皮膚炎",
    kana: "ヒフエン",
    descriptionEn:
      "Inflammation of the skin from causes such as allergies, infection, parasites, or irritants, resulting in redness, itching, hair loss, and lesions.",
    descriptionJa:
      "アレルギーや感染、寄生虫、刺激物などが原因で皮膚に炎症が起こり、赤み・かゆみ・脱毛・皮膚病変を生じる状態。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/skin-disorders-of-dogs/dermatitis-and-dermatologic-problems-in-dogs",
    sourceTitleEn: "Dermatitis and Dermatologic Problems in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/skin-disease",
    sourceTitleJa: "皮膚病",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "skin-disease",
    nameEn: "Skin Disease",
    nameJa: "皮膚疾患",
    kana: "ヒフシッカン",
    descriptionEn:
      "A general term for disorders affecting the skin and coat, including allergic, infectious, parasitic, and hormonal conditions, which commonly cause itching, hair loss, and skin lesions.",
    descriptionJa:
      "アレルギー性、感染性、寄生虫性、ホルモン性など、皮膚や被毛に生じる疾患の総称。かゆみや脱毛、皮膚病変を伴うことが多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/skin-disorders-of-dogs/dermatitis-and-dermatologic-problems-in-dogs",
    sourceTitleEn: "Dermatitis and Dermatologic Problems in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/skin-disease",
    sourceTitleJa: "皮膚病",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "pyoderma",
    nameEn: "Pyoderma",
    nameJa: "膿皮症",
    kana: "ノウヒショウ",
    descriptionEn:
      "A bacterial infection of the skin, usually secondary to allergies or other underlying conditions, causing pustules, crusts, circular scaling, and hair loss.",
    descriptionJa:
      "アレルギーなどの基礎疾患に続発することが多い皮膚の細菌感染症。膿疱やかさぶた、円形のフケ、脱毛を引き起こす。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/pyoderma/pyoderma-in-dogs-and-cats",
    sourceTitleEn: "Pyoderma in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jbvp.org/family/dog/skin/05.html",
    sourceTitleJa: "膿皮症（皮膚の細菌感染）",
    sourceSiteNameJa: "日本臨床獣医学フォーラム",
  },
  {
    slug: "skin-fold-dermatitis",
    nameEn: "Skin Fold Dermatitis",
    nameJa: "皺壁性皮膚炎",
    kana: "シュウヘキセイヒフエン",
    descriptionEn:
      "Inflammation and infection in deep skin folds where moisture and friction allow bacteria and yeast to thrive, causing redness, odor, and discharge. Common in breeds with facial or body wrinkles.",
    descriptionJa:
      "深い皮膚のしわに湿気や摩擦がこもって細菌や酵母が増殖し、赤みや悪臭、分泌物を生じる皮膚炎。顔や体にしわの多い犬種に多い。",
    sourceUrlEn:
      "https://todaysveterinarypractice.com/dermatology/skin-fold-dermatitis-intertrigo-in-dogs/",
    sourceTitleEn: "Skin Fold Dermatitis (Intertrigo) in Dogs",
    sourceSiteNameEn: "Today's Veterinary Practice",
  },
  {
    slug: "demodicosis",
    nameEn: "Demodicosis",
    nameJa: "毛包虫症（ニキビダニ症）",
    kana: "モウホウチュウショウ",
    descriptionEn:
      "A skin disease caused by overgrowth of Demodex mites in the hair follicles, leading to hair loss, scaling, and sometimes secondary infection. Most common in young dogs, often linked to immature or weakened immunity.",
    descriptionJa:
      "毛包内に寄生するニキビダニ（デモデックス）が異常に増殖し、脱毛やフケ、時に二次感染を引き起こす皮膚疾患。免疫が未熟な若齢犬や免疫力の低下した犬に多い。",
    sourceUrlEn: "https://www.merckvetmanual.com/integumentary-system/mange/mange-in-dogs-and-cats",
    sourceTitleEn: "Mange in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jbvp.org/family/dog/skin/06.html",
    sourceTitleJa: "ニキビダニ症（毛包虫症、デモデックス症）",
    sourceSiteNameJa: "日本臨床獣医学フォーラム",
  },
  {
    slug: "malassezia-dermatitis",
    nameEn: "Malassezia Dermatitis",
    nameJa: "マラセチア皮膚炎",
    kana: "マラセチアヒフエン",
    descriptionEn:
      "Inflammation of the skin caused by overgrowth of Malassezia yeast, producing itching, redness, greasy scaling, and a musty odor. Often develops secondary to allergies or other skin disorders.",
    descriptionJa:
      "皮膚の常在菌であるマラセチア（酵母様真菌）が過剰に増殖して起こる皮膚炎。かゆみや赤み、べたつくフケ、独特の脂臭さを伴い、アレルギーなど他の皮膚疾患に続発することが多い。",
    sourceUrlEn: "https://vetmed.illinois.edu/2019/04/16/malassezia-dermatitis-dogs-cats/",
    sourceTitleEn: "Malassezia Dermatitis in Dogs and Cats",
    sourceSiteNameEn: "University of Illinois College of Veterinary Medicine",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/malassezia-dermatitis",
    sourceTitleJa: "マラセチア症",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "seborrhea",
    nameEn: "Seborrhea",
    nameJa: "脂漏症",
    kana: "シロウショウ",
    descriptionEn:
      "A disorder of skin keratinization causing excessive scaling, flaking, or greasy skin and coat, often with odor and secondary infection. It may be inherited or secondary to other diseases.",
    descriptionJa:
      "皮膚の角化異常により、過剰なフケや乾燥、または皮膚・被毛のべたつきが生じる疾患。においや二次感染を伴うことが多く、遺伝性のものと他の疾患に続発するものがある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/seborrhea/seborrhea-in-animals",
    sourceTitleEn: "Seborrhea in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://www.jbvp.org/family/dog/skin/04.html",
    sourceTitleJa: "脂漏症",
    sourceSiteNameJa: "日本臨床獣医学フォーラム",
  },
  {
    slug: "color-dilution-alopecia",
    nameEn: "Color Dilution Alopecia",
    nameJa: "淡色被毛脱毛症",
    kana: "タンショクヒモウダツモウショウ",
    descriptionEn:
      "An inherited hair follicle disorder in dogs with dilute coat colors such as blue or fawn, causing gradual thinning, hair loss, and scaling in the dilute-colored areas.",
    descriptionJa:
      "ブルーやフォーンなどの淡色（ダイリュート）被毛をもつ犬にみられる遺伝性の毛包異常。淡色部分の被毛が徐々に薄くなり、脱毛やフケを生じる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/congenital-and-inherited-anomalies-of-the-integumentary-system/hereditary-alopecia-and-hypotrichosis-in-animals",
    sourceTitleEn: "Hereditary Alopecia and Hypotrichosis in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa: "https://uchihap-vetnote.ipet-ins.com/dog/diseases/cda",
    sourceTitleJa: "淡色被毛脱毛症",
    sourceSiteNameJa: "うちの子おうちの医療事典",
  },
  {
    slug: "black-hair-follicular-dysplasia",
    nameEn: "Black Hair Follicular Dysplasia",
    nameJa: "黒色被毛毛包形成異常",
    kana: "コクショクヒモウモウホウケイセイイジョウ",
    descriptionEn:
      "A rare inherited hair follicle disorder in which hair loss occurs only in the black-haired areas of bicolor or tricolor dogs, usually appearing in early life.",
    descriptionJa:
      "二色または三色の被毛をもつ犬で、黒い毛の部分だけに脱毛が起こるまれな遺伝性の毛包形成異常。通常は幼齢期に発症する。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/congenital-and-inherited-anomalies-of-the-integumentary-system/hereditary-alopecia-and-hypotrichosis-in-animals",
    sourceTitleEn: "Hereditary Alopecia and Hypotrichosis in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "alopecia-x",
    nameEn: "Alopecia X",
    nameJa: "脱毛症X",
    kana: "ダツモウショウエックス",
    descriptionEn:
      "A non-itchy hair cycle disorder causing symmetrical hair loss on the trunk and thighs while the head and legs keep their coat. Most common in Pomeranians and Nordic plush-coated breeds.",
    descriptionJa:
      "頭部や四肢の被毛は残したまま、体幹や大腿部に左右対称の脱毛が生じる、かゆみを伴わない毛周期の異常。ポメラニアンや北方系のダブルコートの犬種に多い。",
    sourceUrlEn: "https://vcahospitals.com/know-your-pet/alopecia-x-in-dogs",
    sourceTitleEn: "Alopecia X in Dogs",
    sourceSiteNameEn: "VCA Animal Hospitals",
    sourceUrlJa: "https://www.jbvp.org/family/dog/skin/08.html",
    sourceTitleJa: "ポメラニアンの脱毛症",
    sourceSiteNameJa: "日本臨床獣医学フォーラム",
  },
  {
    slug: "seasonal-flank-alopecia",
    nameEn: "Seasonal Flank Alopecia",
    nameJa: "季節性側腹部脱毛症",
    kana: "キセツセイソクフクブダツモウショウ",
    descriptionEn:
      "A non-itchy condition causing well-defined hair loss on both flanks, often with darkened skin, that tends to appear and regrow seasonally. Seen frequently in Boxers, Bulldogs, and Airedale Terriers.",
    descriptionJa:
      "両側の脇腹に境界明瞭な脱毛が生じ、皮膚の色素沈着を伴うことが多い、かゆみのない疾患。季節に応じて脱毛と発毛を繰り返す傾向がある。ボクサーやブルドッグ、エアデール・テリアに多い。",
    sourceUrlEn: "https://vcahospitals.com/know-your-pet/seasonal-flank-alopecia",
    sourceTitleEn: "Seasonal Flank Alopecia",
    sourceSiteNameEn: "VCA Animal Hospitals",
  },
  {
    slug: "ichthyosis",
    nameEn: "Ichthyosis",
    nameJa: "魚鱗癬",
    kana: "ギョリンセン",
    descriptionEn:
      "An inherited disorder of skin keratinization that causes persistent, fish-scale-like flaking and thickening of the skin, usually from a young age. Known in Golden Retrievers and American Bulldogs.",
    descriptionJa:
      "皮膚の角化異常により、魚のうろこのようなフケや皮膚の肥厚が若齢期から持続する遺伝性疾患。ゴールデン・レトリーバーやアメリカン・ブルドッグで知られている。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/congenital-and-inherited-anomalies-of-the-integumentary-system/hyperplastic-and-seborrheic-syndromes-in-animals",
    sourceTitleEn: "Hyperplastic and Seborrheic Syndromes in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "hyperkeratosis",
    nameEn: "Hyperkeratosis",
    nameJa: "角化亢進症",
    kana: "カクカコウシンショウ",
    descriptionEn:
      "Excessive thickening of the outer keratin layer of the skin, typically affecting the nose and footpads, which can become dry, hard, and cracked. It may be inherited or associated with age and other diseases.",
    descriptionJa:
      "皮膚の角質層が過剰に厚くなる状態で、主に鼻や肉球が乾燥して硬くなり、ひび割れを起こす。遺伝性のもののほか、加齢や他の疾患に伴うものがある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/congenital-and-inherited-anomalies-of-the-integumentary-system/hyperplastic-and-seborrheic-syndromes-in-animals",
    sourceTitleEn: "Hyperplastic and Seborrheic Syndromes in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "hyperplastic-dermatosis",
    nameEn: "Hyperplastic Dermatosis",
    nameJa: "過形成性皮膚症",
    kana: "カケイセイセイヒフショウ",
    descriptionEn:
      "A skin disorder characterized by thickening of the epidermis, causing greasy, darkened, itchy skin often complicated by yeast infection. A hereditary form is recognized in West Highland White Terriers.",
    descriptionJa:
      "表皮が過剰に増殖して厚くなり、皮膚のべたつきや色素沈着、かゆみを生じる皮膚疾患。マラセチアの感染を併発することが多い。ウエスト・ハイランド・ホワイト・テリアで遺伝性のものが知られている。",
  },
  {
    slug: "lethal-acrodermatitis",
    nameEn: "Lethal Acrodermatitis",
    nameJa: "致死性先端皮膚炎",
    kana: "チシセイセンタンヒフエン",
    descriptionEn:
      "A rare inherited disease causing poor growth, crusting skin lesions on the feet and face, and weakened immunity, usually fatal at a young age. Specific to Bull Terriers.",
    descriptionJa:
      "発育不良、足先や顔面の痂皮を伴う皮膚病変、免疫力の低下を引き起こすまれな遺伝性疾患で、多くは若齢で死に至る。ブル・テリアに特有である。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/congenital-and-inherited-anomalies-of-the-integumentary-system/cutaneous-manifestations-of-multisystemic-and-metabolic-defects-in-animals",
    sourceTitleEn: "Cutaneous Manifestations of Multisystemic and Metabolic Defects in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "ectodermal-dysplasia",
    nameEn: "Ectodermal Dysplasia",
    nameJa: "外胚葉形成不全",
    kana: "ガイハイヨウケイセイフゼン",
    descriptionEn:
      "A congenital disorder of tissues derived from the ectoderm, causing hair loss or absence and often abnormal or missing teeth. The hairless trait of breeds such as the Chinese Crested is a form of this condition.",
    descriptionJa:
      "外胚葉に由来する組織の先天的な形成異常で、被毛の欠如や脱毛のほか、歯の欠損や形態異常を伴うことが多い。チャイニーズ・クレステッド・ドッグなど無毛犬種の無毛形質もこの一種である。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/congenital-and-inherited-anomalies-of-the-integumentary-system/hereditary-alopecia-and-hypotrichosis-in-animals",
    sourceTitleEn: "Hereditary Alopecia and Hypotrichosis in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "zinc-responsive-dermatosis",
    nameEn: "Zinc-Responsive Dermatosis",
    nameJa: "亜鉛反応性皮膚症",
    kana: "アエンハンノウセイヒフショウ",
    descriptionEn:
      "A skin disorder related to zinc deficiency or impaired zinc absorption, causing crusting, scaling, and hair loss mainly around the eyes, mouth, and ears. Common in Siberian Huskies and Alaskan Malamutes.",
    descriptionJa:
      "亜鉛の不足や吸収障害に関連して起こる皮膚疾患で、主に目や口の周り、耳に痂皮やフケ、脱毛を生じる。シベリアン・ハスキーやアラスカン・マラミュートに多い。",
    sourceUrlEn: "https://vcahospitals.com/know-your-pet/zinc-responsive-dermatosis-in-dogs",
    sourceTitleEn: "Zinc-Responsive Dermatosis in Dogs",
    sourceSiteNameEn: "VCA Animal Hospitals",
  },
  {
    slug: "solar-dermatitis",
    nameEn: "Solar Dermatitis",
    nameJa: "日光皮膚炎",
    kana: "ニッコウヒフエン",
    descriptionEn:
      "Sun-induced inflammation of lightly pigmented, sparsely haired skin, such as the nose or belly, causing redness, scaling, and scarring. Chronic exposure can lead to skin cancer. Common in light-skinned, short-coated dogs.",
    descriptionJa:
      "鼻や腹部など色素が薄く毛の少ない皮膚が紫外線を浴びて起こる炎症で、赤みやフケ、瘢痕を生じる。慢性化すると皮膚がんにつながることがある。皮膚の色が薄い短毛の犬に多い。",
    sourceUrlEn: "https://vcahospitals.com/know-your-pet/solar-dermatitis-in-dogs",
    sourceTitleEn: "Solar Dermatitis in Dogs",
    sourceSiteNameEn: "VCA Animal Hospitals",
  },
  {
    slug: "vitiligo",
    nameEn: "Vitiligo",
    nameJa: "白斑",
    kana: "ハクハン",
    descriptionEn:
      "A condition in which pigment-producing cells are lost, causing patches of white skin and hair, typically on the nose, lips, and around the eyes. It is cosmetic and causes no discomfort.",
    descriptionJa:
      "色素をつくる細胞が失われ、主に鼻や唇、目の周りの皮膚や被毛が白く抜ける疾患。見た目の変化のみで、痛みやかゆみは伴わない。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/dog-owners/skin-disorders-of-dogs/congenital-and-inherited-skin-disorders-in-dogs",
    sourceTitleEn: "Congenital and Inherited Skin Disorders in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "dalmatian-bronzing-syndrome",
    nameEn: "Dalmatian Bronzing Syndrome",
    nameJa: "ダルメシアン・ブロンジング症候群",
    kana: "ダルメシアン・ブロンジングショウコウグン",
    descriptionEn:
      "A skin condition in Dalmatians in which the white coat develops a bronze or reddish-brown discoloration, usually along the back, often accompanied by patchy hair loss and folliculitis.",
    descriptionJa:
      "ダルメシアンにみられる皮膚疾患で、主に背中の白い被毛が赤褐色やブロンズ色に変色し、部分的な脱毛や毛包炎を伴うことが多い。",
  },
  {
    slug: "follicular-cysts",
    nameEn: "Follicular Cysts",
    nameJa: "毛包嚢胞",
    kana: "モウホウノウホウ",
    descriptionEn:
      "Benign, fluid- or keratin-filled sacs that form within hair follicles, appearing as firm, round lumps in or under the skin. They may rupture and cause local inflammation.",
    descriptionJa:
      "毛包内に角質などがたまって形成される良性の袋状病変で、皮膚内や皮下に硬く丸いしこりとして現れる。破裂すると周囲に炎症を起こすことがある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/tumors-of-the-skin-and-soft-tissues/epidermal-and-hair-follicle-tumors-in-animals",
    sourceTitleEn: "Epidermal and Hair Follicle Tumors in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "onychodystrophy",
    nameEn: "Onychodystrophy",
    nameJa: "爪ジストロフィー",
    kana: "ツメジストロフィー",
    descriptionEn:
      "Abnormal formation or growth of the claws, causing brittle, misshapen, split, or sloughing nails that may be painful. Inherited and immune-mediated forms occur, notably in German Shepherds and Gordon Setters.",
    descriptionJa:
      "爪の形成や成長に異常が生じ、爪がもろくなる、変形する、割れる、脱落するなどの症状を示す疾患で、痛みを伴うこともある。遺伝性や免疫介在性のものがあり、ジャーマン・シェパード・ドッグやゴードン・セターで知られている。",
    sourceUrlEn: "https://vcahospitals.com/know-your-pet/symmetric-lupoid-onychodystrophy-in-dogs",
    sourceTitleEn: "Symmetric Lupoid Onychodystrophy in Dogs",
    sourceSiteNameEn: "VCA Animal Hospitals",
  },
  {
    slug: "spiculosis",
    nameEn: "Spiculosis",
    nameJa: "スピキュロシス",
    kana: "スピキュロシス",
    descriptionEn:
      "A rare hair disorder in which thick, bristle-like spicules of hair form, typically on the hocks or legs. Reported mainly in Kerry Blue Terriers.",
    descriptionJa:
      "主に飛節や四肢に、太く硬いとげ状の毛が生じるまれな被毛の異常。主にケリー・ブルー・テリアで報告されている。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/congenital-and-inherited-anomalies-of-the-integumentary-system/hereditary-alopecia-and-hypotrichosis-in-animals",
    sourceTitleEn: "Hereditary Alopecia and Hypotrichosis in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "cutaneous-histiocytoma",
    nameEn: "Cutaneous Histiocytoma",
    nameJa: "皮膚組織球腫",
    kana: "ヒフソシキキュウシュ",
    descriptionEn:
      "A common benign skin tumor that appears as a small, round, hairless, often red lump, usually on the head, ears, or limbs. It typically regresses on its own. Most common in young dogs.",
    descriptionJa:
      "頭部や耳、四肢などに、小さく丸い無毛の赤いしこりとして現れる一般的な良性の皮膚腫瘍。多くは自然に退縮する。若齢犬に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/tumors-of-the-skin-and-soft-tissues/lymphocytic-histiocytic-and-related-cutaneous-tumors-in-animals",
    sourceTitleEn: "Lymphocytic, Histiocytic, and Related Cutaneous Tumors in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  // ── Cancer ──────────────────────────────────────────────
  {
    slug: "cancer",
    nameEn: "Cancer",
    nameJa: "がん（悪性腫瘍）",
    kana: "ガン",
    descriptionEn:
      "A general term for malignant tumors, in which abnormal cells grow uncontrollably, invade surrounding tissues, and may spread to other organs. It is a leading cause of death in older dogs.",
    descriptionJa:
      "異常な細胞が無秩序に増殖し、周囲の組織に浸潤したり他の臓器へ転移したりする悪性腫瘍の総称。高齢犬の主要な死因の一つである。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/special-pet-topics/cancer-and-tumors/introduction-to-cancer-and-tumors-in-animals",
    sourceTitleEn: "Introduction to Cancer and Tumors in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "osteosarcoma",
    nameEn: "Osteosarcoma",
    nameJa: "骨肉腫",
    kana: "コツニクシュ",
    descriptionEn:
      "The most common primary bone tumor in dogs, highly aggressive and often metastatic. Typically affects the limb bones of large and giant breeds, causing severe pain and swelling.",
    descriptionJa:
      "犬で最も多い原発性骨腫瘍で、悪性度が高く転移しやすい。大型・超大型犬の四肢骨に好発し、激しい疼痛と腫脹を引き起こす。",
    sourceUrlEn: "https://www.acvs.org/small-animal/bone-tumors-in-cats-and-dogs/",
    sourceTitleEn: "Bone Tumors in Cats and Dogs",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa:
      "https://www.vetmed.hokudai.ac.jp/VMTH/content/files/department/oncology/HUVTH-5_OSA.pdf",
    sourceTitleJa: "犬の骨肉腫",
    sourceSiteNameJa: "北海道大学動物医療センター",
  },
  {
    slug: "lymphoma",
    nameEn: "Lymphoma",
    nameJa: "リンパ腫",
    kana: "リンパシュ",
    descriptionEn:
      "A common cancer originating in lymphocytes, most often presenting as enlarged lymph nodes. Highly treatable with chemotherapy though rarely cured. Affects many breeds.",
    descriptionJa:
      "リンパ球由来の犬で多い悪性腫瘍で、リンパ節腫大として現れることが多い。化学療法への反応性は高いが完治はまれ。多くの犬種に発生する。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/circulatory-system/lymphoma-in-dogs/lymphoma-in-dogs",
    sourceTitleEn: "Lymphoma in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa:
      "https://www.vetmed.hokudai.ac.jp/VMTH/content/files/department/oncology/HUVTH-2_LSA.pdf",
    sourceTitleJa: "犬と猫のリンパ腫",
    sourceSiteNameJa: "北海道大学動物医療センター",
  },
  {
    slug: "hemangiosarcoma",
    nameEn: "Hemangiosarcoma",
    nameJa: "血管肉腫",
    kana: "ケッカンニクシュ",
    descriptionEn:
      "A highly aggressive malignant tumor arising from blood vessel cells, commonly affecting the spleen, heart, and liver. Often presents with sudden internal hemorrhage. Common in Golden Retrievers and German Shepherds.",
    descriptionJa:
      "血管内皮細胞由来の悪性腫瘍で、脾臓・心臓・肝臓に好発し突然の内出血として現れることが多い高悪性度腫瘍。ゴールデンやシェパードに多い。",
    sourceUrlEn:
      "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/hemangiosarcoma-dogs",
    sourceTitleEn: "Hemangiosarcoma in dogs",
    sourceSiteNameEn: "Cornell University College of Veterinary Medicine",
  },
  {
    slug: "mast-cell-tumor",
    nameEn: "Mast Cell Tumor",
    nameJa: "肥満細胞腫",
    kana: "ヒマンサイボウシュ",
    descriptionEn:
      "The most common malignant skin tumor in dogs arising from mast cells, ranging from benign to highly aggressive. Can release histamine causing systemic signs.",
    descriptionJa:
      "肥満細胞由来の犬で最も多い悪性皮膚腫瘍で、良性から高悪性度まで幅広い。ヒスタミン放出により全身症状を引き起こすことがある。",
    sourceUrlEn: "https://www.acvs.org/small-animal/mast-cell-tumors/",
    sourceTitleEn: "Mast Cell Tumors",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa:
      "https://www.vetmed.hokudai.ac.jp/VMTH/content/files/department/oncology/HUVTH-1_MCT.pdf",
    sourceTitleJa: "犬の肥満細胞腫",
    sourceSiteNameJa: "北海道大学動物医療センター",
  },
  {
    slug: "melanoma",
    nameEn: "Melanoma",
    nameJa: "メラノーマ（悪性黒色腫）",
    kana: "メラノーマ",
    descriptionEn:
      "A tumor arising from pigment-producing cells. Those in the mouth or nail bed are usually malignant and prone to spread, while many on haired skin are benign.",
    descriptionJa:
      "色素をつくるメラノサイトから発生する腫瘍。口腔内や爪床に生じるものは悪性で転移しやすいことが多い一方、有毛部の皮膚にできるものは良性であることが多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/tumors-of-the-skin-and-soft-tissues/tumors-of-melanocytic-origin-in-animals",
    sourceTitleEn: "Tumors of Melanocytic Origin in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa:
      "https://www.fujifilm.com/jp/ja/healthcare/veterinary/column/ca-ve-k9-oral-melanoma",
    sourceTitleJa: "病理・細胞診 診断医コラム 第2回：犬の口腔の悪性黒色腫（獣医療従事者向け）",
    sourceSiteNameJa: "富士フイルムVETシステムズ",
  },
  {
    slug: "squamous-cell-carcinoma",
    nameEn: "Squamous Cell Carcinoma",
    nameJa: "扁平上皮癌",
    kana: "ヘンペイジョウヒガン",
    descriptionEn:
      "A malignant tumor of the squamous cells of the skin or mucous membranes, commonly affecting the mouth, nail beds, and sun-exposed skin. It tends to invade locally, destroying surrounding tissue.",
    descriptionJa:
      "皮膚や粘膜の扁平上皮細胞から発生する悪性腫瘍で、口腔、爪床、日光にさらされる皮膚に多い。局所的に浸潤して周囲の組織を破壊する傾向がある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/tumors-of-the-skin-and-soft-tissues/epidermal-and-hair-follicle-tumors-in-animals",
    sourceTitleEn: "Epidermal and Hair Follicle Tumors in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "soft-tissue-sarcoma",
    nameEn: "Soft Tissue Sarcoma",
    nameJa: "軟部組織肉腫",
    kana: "ナンブソシキニクシュ",
    descriptionEn:
      "A group of malignant tumors arising from connective tissues such as fat, muscle, nerves, and fibrous tissue. They typically grow as firm masses that invade locally and tend to recur after removal.",
    descriptionJa:
      "脂肪、筋肉、神経、線維組織などの結合組織から発生する悪性腫瘍の総称。硬いしこりとして局所に浸潤しながら増大し、切除後に再発しやすい傾向がある。",
    sourceUrlEn:
      "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/soft-tissue-sarcomas-dogs",
    sourceTitleEn: "Soft tissue sarcomas in dogs",
    sourceSiteNameEn: "Cornell University College of Veterinary Medicine",
  },
  {
    slug: "bladder-cancer",
    nameEn: "Bladder Cancer",
    nameJa: "膀胱がん",
    kana: "ボウコウガン",
    descriptionEn:
      "A malignant tumor of the urinary bladder, most often transitional cell carcinoma, causing blood in the urine, straining, and frequent urination. Scottish Terriers are notably predisposed.",
    descriptionJa:
      "膀胱に発生する悪性腫瘍で、多くは移行上皮癌である。血尿や排尿困難、頻尿を引き起こす。スコティッシュ・テリアで発生リスクが高いことが知られている。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/urinary-system/noninfectious-diseases-of-the-urinary-system-in-small-animals/neoplasia-of-the-urinary-system-in-dogs-and-cats",
    sourceTitleEn: "Neoplasia of the Urinary System in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa:
      "https://www.vetmed.hokudai.ac.jp/VMTH/content/files/department/oncology/HUVTH-4_TCC.pdf",
    sourceTitleJa: "犬の膀胱腫瘍",
    sourceSiteNameJa: "北海道大学動物医療センター",
  },
  {
    slug: "stomach-cancer",
    nameEn: "Stomach Cancer",
    nameJa: "胃がん",
    kana: "イガン",
    descriptionEn:
      "A malignant tumor of the stomach, most often adenocarcinoma, causing chronic vomiting, weight loss, and loss of appetite. It mainly affects older dogs.",
    descriptionJa:
      "胃に発生する悪性腫瘍で、多くは腺癌である。慢性的な嘔吐や体重減少、食欲不振を引き起こす。主に高齢犬にみられる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/digestive-system/neoplasia-of-the-gastrointestinal-tract-in-small-animals/gastrointestinal-neoplasia-in-dogs-and-cats",
    sourceTitleEn: "Gastrointestinal Neoplasia in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "hair-follicle-tumors",
    nameEn: "Hair Follicle Tumors",
    nameJa: "毛包腫瘍",
    kana: "モウホウシュヨウ",
    descriptionEn:
      "A group of tumors arising from hair follicle cells, appearing as firm lumps in or under the skin. Most are benign, though some can recur locally.",
    descriptionJa:
      "毛包を構成する細胞から発生する腫瘍の総称で、皮膚内や皮下の硬いしこりとして現れる。多くは良性だが、局所で再発するものもある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/integumentary-system/tumors-of-the-skin-and-soft-tissues/epidermal-and-hair-follicle-tumors-in-animals",
    sourceTitleEn: "Epidermal and Hair Follicle Tumors in Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  // ── Reproductive ────────────────────────────────────────
  {
    slug: "cryptorchidism",
    nameEn: "Cryptorchidism",
    nameJa: "停留精巣",
    kana: "テイリュウセイソウ",
    descriptionEn:
      "A condition in which one or both testicles fail to descend into the scrotum, remaining in the abdomen or groin. Retained testicles carry a higher risk of tumors and torsion.",
    descriptionJa:
      "片側または両側の精巣が陰嚢内に下降せず、腹腔内や鼠径部にとどまる状態。停留した精巣は腫瘍化や捻転のリスクが高い。",
    sourceUrlEn:
      "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/cryptorchidism-dogs-retained-testicle",
    sourceTitleEn: "Cryptorchidism in dogs (retained testicle)",
    sourceSiteNameEn: "Cornell University College of Veterinary Medicine",
  },
  {
    slug: "pyometra",
    nameEn: "Pyometra",
    nameJa: "子宮蓄膿症",
    kana: "シキュウチクノウショウ",
    descriptionEn:
      "A potentially life-threatening bacterial infection of the uterus in which pus accumulates, typically developing in the weeks after a heat cycle. It affects unspayed females, especially middle-aged and older dogs.",
    descriptionJa:
      "子宮内に細菌感染が起こり膿がたまる、命に関わることもある疾患。発情後の数週間に発症することが多く、避妊手術を受けていない中高齢の雌犬に多い。",
    sourceUrlEn: "https://www.acvs.org/small-animal/pyometra/",
    sourceTitleEn: "Pyometra",
    sourceSiteNameEn: "American College of Veterinary Surgeons",
    sourceUrlJa: "https://jamc.co.jp/dog_colum/849/",
    sourceTitleJa: "犬の緊急疾患：当院で多い病気１０選",
    sourceSiteNameJa: "日本動物医療センター",
  },
  {
    slug: "dystocia",
    nameEn: "Dystocia",
    nameJa: "難産",
    kana: "ナンザン",
    descriptionEn:
      "Difficult or obstructed birth, in which a dam is unable to deliver puppies normally due to maternal or fetal factors. Brachycephalic breeds such as Bulldogs are especially prone.",
    descriptionJa:
      "母体側または胎子側の要因により、正常に分娩できない状態。ブルドッグなどの短頭種で特に起こりやすい。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/reproductive-system/reproductive-diseases-of-the-female-small-animal/dystocia-in-small-animals",
    sourceTitleEn: "Dystocia in Small Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
    sourceUrlJa:
      "https://jamc.co.jp/dog_colum/%e7%8a%ac%e3%81%ae%e5%87%ba%e7%94%a3%e3%80%80%e3%81%93%e3%82%8c%e3%81%af%e9%9b%a3%e7%94%a3%ef%bc%9f%e5%b8%9d%e7%8e%8b%e5%88%87%e9%96%8b%e3%81%af%e5%bf%85%e8%a6%81%ef%bc%9f/",
    sourceTitleJa: "犬の出産 これは難産？帝王切開は必要？",
    sourceSiteNameJa: "日本動物医療センター",
  },
  {
    slug: "vaginal-hyperplasia",
    nameEn: "Vaginal Hyperplasia",
    nameJa: "膣過形成",
    kana: "チツカケイセイ",
    descriptionEn:
      "Excessive swelling of the vaginal lining in response to estrogen during heat, which can protrude from the vulva as a mass. It usually resolves after the heat cycle ends. More common in young large and brachycephalic breeds.",
    descriptionJa:
      "発情期のエストロジェンの影響で膣粘膜が過剰に腫れ、外陰部から塊状に突出することがある状態。通常は発情の終了とともに退縮する。若齢の大型犬や短頭種に多い。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/reproductive-system/reproductive-diseases-of-the-female-small-animal/vaginal-hyperplasia-in-small-animals",
    sourceTitleEn: "Vaginal Hyperplasia in Small Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "disorders-of-sex-development",
    nameEn: "Disorders of Sex Development",
    nameJa: "性分化疾患",
    kana: "セイブンカシッカン",
    descriptionEn:
      "A general term for congenital conditions in which chromosomal, gonadal, or anatomical sex develops atypically, resulting in ambiguous genitalia or reproductive abnormalities.",
    descriptionJa:
      "染色体、性腺、外見上の性の発達が非典型的に進む先天性疾患の総称で、外生殖器の形態異常や生殖機能の異常を生じる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/reproductive-system/congenital-and-inherited-anomalies-of-the-reproductive-system/intersex-conditions-of-animals",
    sourceTitleEn: "Intersex Conditions of Animals",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "fetal-anasarca",
    nameEn: "Fetal Anasarca",
    nameJa: "胎子水腫",
    kana: "タイシスイシュ",
    descriptionEn:
      "A congenital condition in which a fetus develops severe generalized fluid accumulation under the skin, often causing difficult birth and usually fatal for the puppy. Seen most often in Bulldogs and other brachycephalic breeds.",
    descriptionJa:
      "胎子の全身の皮下に重度の水分貯留が生じる先天性の異常で、難産の原因となることが多く、子犬は多くの場合助からない。ブルドッグなどの短頭種で多くみられる。",
    sourceUrlEn: "https://www.akcchf.org/grant-directory/02193-a/",
    sourceTitleEn: "02193-A: Identifying the Genetic Basis of Fetal Anasarca in Bulldogs/Canines",
    sourceSiteNameEn: "AKC Canine Health Foundation",
  },
  // ── Other ───────────────────────────────────────────────
  {
    slug: "mdr1-gene-mutation",
    nameEn: "MDR1 Gene Mutation",
    nameJa: "MDR1遺伝子変異（薬剤感受性）",
    kana: "エムディーアールワンイデンシヘンイ",
    descriptionEn:
      "An inherited mutation in the MDR1 (ABCB1) gene that impairs a drug-transport protein, making affected dogs highly sensitive to certain drugs such as ivermectin. Common in Collies, Australian Shepherds, and related herding breeds.",
    descriptionJa:
      "薬物を排出するタンパク質をつくるMDR1（ABCB1）遺伝子の遺伝性変異で、イベルメクチンなど特定の薬剤に対して重い副作用を起こしやすくなる。コリーやオーストラリアン・シェパードなどの牧羊犬種に多い。",
    sourceUrlEn:
      "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/drug-sensitivity-mdr1",
    sourceTitleEn: "Drug sensitivity: MDR1",
    sourceSiteNameEn: "Cornell University College of Veterinary Medicine",
  },
  {
    slug: "anesthesia-sensitivity",
    nameEn: "Anesthesia Sensitivity",
    nameJa: "麻酔感受性",
    kana: "マスイカンジュセイ",
    descriptionEn:
      "An increased risk of adverse or prolonged reactions to anesthetic drugs, related to factors such as body composition, drug metabolism, or genetics. Sighthounds such as Greyhounds are a well-known example.",
    descriptionJa:
      "体組成や薬物代謝、遺伝的要因などにより、麻酔薬に対して副作用や覚醒の遅れが起こりやすい状態。グレーハウンドなどの視覚ハウンドがよく知られている。",
  },
  {
    slug: "malignant-hyperthermia",
    nameEn: "Malignant Hyperthermia",
    nameJa: "悪性高熱症",
    kana: "アクセイコウネツショウ",
    descriptionEn:
      "A rare inherited muscle disorder in which certain anesthetic gases or stress trigger a rapid, dangerous rise in body temperature, muscle rigidity, and metabolic crisis.",
    descriptionJa:
      "特定の吸入麻酔薬やストレスが引き金となり、急激な体温上昇、筋肉の硬直、代謝異常を起こすまれな遺伝性の筋疾患。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/musculoskeletal-system/myopathies-in-dogs-and-cats/malignant-hyperthermia-in-dogs-and-cats",
    sourceTitleEn: "Malignant Hyperthermia in Dogs and Cats",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "heatstroke",
    nameEn: "Heatstroke",
    nameJa: "熱中症",
    kana: "ネッチュウショウ",
    descriptionEn:
      "A life-threatening rise in body temperature caused by hot or humid conditions or exertion, leading to collapse and multiple organ damage. Brachycephalic, thick-coated, and overweight dogs are especially at risk.",
    descriptionJa:
      "高温多湿の環境や運動により体温が過度に上昇し、虚脱や多臓器障害を引き起こす命に関わる状態。短頭種や被毛の厚い犬、肥満の犬で特に起こりやすい。",
    sourceUrlEn:
      "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/heatstroke-medical-emergency",
    sourceTitleEn: "Heatstroke: A medical emergency",
    sourceSiteNameEn: "Cornell University College of Veterinary Medicine",
    sourceUrlJa: "https://jamc.co.jp/dog_colum/1294/",
    sourceTitleJa: "犬の熱中症 知っておきたいこと",
    sourceSiteNameJa: "日本動物医療センター",
  },
  {
    slug: "obesity",
    nameEn: "Obesity",
    nameJa: "肥満",
    kana: "ヒマン",
    descriptionEn:
      "Excess accumulation of body fat, usually from overfeeding and lack of exercise, which increases the risk of joint disease, diabetes, breathing problems, and shortened lifespan.",
    descriptionJa:
      "主に過食や運動不足により体脂肪が過剰に蓄積した状態で、関節疾患や糖尿病、呼吸器の問題、寿命の短縮のリスクを高める。",
    sourceUrlEn:
      "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/obesity-and-weight-loss-dogs",
    sourceTitleEn: "Obesity and weight loss in dogs",
    sourceSiteNameEn: "Cornell University College of Veterinary Medicine",
  },
  {
    slug: "separation-anxiety",
    nameEn: "Separation Anxiety",
    nameJa: "分離不安",
    kana: "ブンリフアン",
    descriptionEn:
      "A behavioral disorder in which a dog shows distress when left alone or separated from its owner, such as excessive barking, destructive behavior, or house soiling.",
    descriptionJa:
      "ひとりで残されたり飼い主と離れたりした際に強い不安を示す行動障害で、過剰な吠え、破壊行動、不適切な排泄などがみられる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/behavior/behavior-of-dogs/behavior-problems-of-dogs",
    sourceTitleEn: "Behavior Problems of Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "compulsive-disorder",
    nameEn: "Compulsive Disorder",
    nameJa: "常同障害（強迫性障害）",
    kana: "ジョウドウショウガイ",
    descriptionEn:
      "A behavioral disorder in which a dog repeats normal behaviors excessively and out of context, such as tail chasing, flank sucking, or licking, interfering with normal function. Some forms are breed-associated, such as tail chasing in Bull Terriers.",
    descriptionJa:
      "尾追い、脇腹吸い、舐め行動など本来の行動を過剰かつ場面に合わず繰り返し、日常生活に支障をきたす行動障害。ブル・テリアの尾追いなど犬種に関連するものもある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/behavior/behavior-of-dogs/behavior-problems-of-dogs",
    sourceTitleEn: "Behavior Problems of Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "double-merle-syndrome",
    nameEn: "Double Merle Syndrome",
    nameJa: "ダブルマール症候群",
    kana: "ダブルマールショウコウグン",
    descriptionEn:
      "A condition in puppies that inherit two copies of the merle gene, typically from merle-to-merle breeding, resulting in a mostly white coat and a high risk of deafness and eye defects.",
    descriptionJa:
      "主にマール同士の交配により、マール遺伝子を2つ受け継いだ子犬にみられる状態。被毛の大部分が白くなり、聴覚障害や眼の形成異常のリスクが高い。",
    sourceUrlEn: "https://ofa.org/diseases/other-phenotypic-evaluations/congenital-deafness/",
    sourceTitleEn: "Congenital Deafness",
    sourceSiteNameEn: "Orthopedic Foundation for Animals",
  },
  {
    slug: "distemper",
    nameEn: "Canine Distemper",
    nameJa: "犬ジステンパー",
    kana: "イヌジステンパー",
    descriptionEn:
      "A highly contagious viral disease affecting the respiratory, gastrointestinal, and nervous systems, causing fever, coughing, diarrhea, and seizures. It is often fatal and preventable by vaccination.",
    descriptionJa:
      "呼吸器、消化器、神経系を侵す感染力の強いウイルス性疾患で、発熱、咳、下痢、けいれんなどを引き起こす。致死率が高く、ワクチンで予防できる。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/infectious-diseases/canine-distemper/canine-distemper",
    sourceTitleEn: "Canine Distemper",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
  {
    slug: "ehrlichiosis",
    nameEn: "Ehrlichiosis",
    nameJa: "エーリキア症",
    kana: "エーリキアショウ",
    descriptionEn:
      "A tick-borne bacterial infection caused by Ehrlichia species that attacks white blood cells, causing fever, lethargy, low platelet counts, and bleeding tendencies. It can become chronic.",
    descriptionJa:
      "マダニが媒介するエーリキア属の細菌が白血球に感染して起こる疾患で、発熱、元気消失、血小板減少、出血傾向を引き起こす。慢性化することがある。",
    sourceUrlEn:
      "https://www.merckvetmanual.com/infectious-diseases/rickettsial-diseases-in-dogs/ehrlichiosis-in-dogs",
    sourceTitleEn: "Ehrlichiosis in Dogs",
    sourceSiteNameEn: "Merck Veterinary Manual",
  },
];

const seedDiseases = () => seedMaster("diseases", "disease", diseases);

export default seedDiseases;
