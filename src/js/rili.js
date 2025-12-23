//********日历
function ByLz_RiLi(){
document.writeln("<div id=\'TS-date\' class=\'TS_icon\'>");
document.writeln("    <i id=\'TS-date90\'></i>");
document.writeln("    <i id=\'TS-date00\'></i>");
document.writeln("    <i id=\'TS-date01\'></i>");
document.writeln("    <i id=\'TS-date02\'></i>");
document.writeln("    <i id=\'TS-date93\'></i>");
document.writeln("    <i id=\'TS-date03\'></i>");
document.writeln("    <i id=\'TS-date04\'></i>");
document.writeln("    <i id=\'TS-date05\'></i>");
document.writeln("    <i id=\'TS-date96\'></i>");
document.writeln("    <i id=\'TS-date06\'></i>");
document.writeln("    <i id=\'TS-date07\'></i>");
document.writeln("    <i id=\'TS-date98\'></i>");
document.writeln("    <i id=\'TS-date08\'></i>");
document.writeln("    <i id=\'TS-date09\'></i>");
document.writeln("    <i id=\'TS-date10\'></i>");
document.writeln("    <i id=\'TS-date11\'></i>");
document.writeln("</div>");
}
function ByLz_CS(){
document.writeln("<div id=\'TS-date\' class=\'TS_icon\'>");
document.writeln("    <i id=\'TS-date99\'></i>");
document.writeln("</div>");
}
/**
* @1900-2100区间内的公历、农历互转
* @charset UTF-8
*/
var calendar = {
    /** 农历1900-2100的润大小信息表 */
    lunarInfo:[0x04bd8,0x04ae0,0x0a570,0x054d5,0x0d260,0x0d950,0x16554,0x056a0,0x09ad0,0x055d2,//1900-1909
            0x04ae0,0x0a5b6,0x0a4d0,0x0d250,0x1d255,0x0b540,0x0d6a0,0x0ada2,0x095b0,0x14977,//1910-1919
            0x04970,0x0a4b0,0x0b4b5,0x06a50,0x06d40,0x1ab54,0x02b60,0x09570,0x052f2,0x04970,//1920-1929
            0x06566,0x0d4a0,0x0ea50,0x06e95,0x05ad0,0x02b60,0x186e3,0x092e0,0x1c8d7,0x0c950,//1930-1939
            0x0d4a0,0x1d8a6,0x0b550,0x056a0,0x1a5b4,0x025d0,0x092d0,0x0d2b2,0x0a950,0x0b557,//1940-1949
            0x06ca0,0x0b550,0x15355,0x04da0,0x0a5b0,0x14573,0x052b0,0x0a9a8,0x0e950,0x06aa0,//1950-1959
            0x0aea6,0x0ab50,0x04b60,0x0aae4,0x0a570,0x05260,0x0f263,0x0d950,0x05b57,0x056a0,//1960-1969
            0x096d0,0x04dd5,0x04ad0,0x0a4d0,0x0d4d4,0x0d250,0x0d558,0x0b540,0x0b6a0,0x195a6,//1970-1979
            0x095b0,0x049b0,0x0a974,0x0a4b0,0x0b27a,0x06a50,0x06d40,0x0af46,0x0ab60,0x09570,//1980-1989
            0x04af5,0x04970,0x064b0,0x074a3,0x0ea50,0x06b58,0x055c0,0x0ab60,0x096d5,0x092e0,//1990-1999
            0x0c960,0x0d954,0x0d4a0,0x0da50,0x07552,0x056a0,0x0abb7,0x025d0,0x092d0,0x0cab5,//2000-2009
            0x0a950,0x0b4a0,0x0baa4,0x0ad50,0x055d9,0x04ba0,0x0a5b0,0x15176,0x052b0,0x0a930,//2010-2019
            0x07954,0x06aa0,0x0ad50,0x05b52,0x04b60,0x0a6e6,0x0a4e0,0x0d260,0x0ea65,0x0d530,//2020-2029
            0x05aa0,0x076a3,0x096d0,0x04afb,0x04ad0,0x0a4d0,0x1d0b6,0x0d250,0x0d520,0x0dd45,//2030-2039
            0x0b5a0,0x056d0,0x055b2,0x049b0,0x0a577,0x0a4b0,0x0aa50,0x1b255,0x06d20,0x0ada0,//2040-2049
            /**Add By JJonline@JJonline.Cn**/
            0x14b63,0x09370,0x049f8,0x04970,0x064b0,0x168a6,0x0ea50, 0x06b20,0x1a6c4,0x0aae0,//2050-2059
            0x0a2e0,0x0d2e3,0x0c960,0x0d557,0x0d4a0,0x0da50,0x05d55,0x056a0,0x0a6d0,0x055d4,//2060-2069
            0x052d0,0x0a9b8,0x0a950,0x0b4a0,0x0b6a6,0x0ad50,0x055a0,0x0aba4,0x0a5b0,0x052b0,//2070-2079
            0x0b273,0x06930,0x07337,0x06aa0,0x0ad50,0x14b55,0x04b60,0x0a570,0x054e4,0x0d160,//2080-2089
            0x0e968,0x0d520,0x0daa0,0x16aa6,0x056d0,0x04ae0,0x0a9d4,0x0a2d0,0x0d150,0x0f252,//2090-2099
            0x0d520],//2100


	
    /** 阳历节日 日期用2位数表示*/
    festival: {
		'01-01':  {title: '元旦节'},
		'01-10':  {title: '中国人民警察节 & 110宣传日'},
		'01-26':  {title: '国际海关日'},
		
		'02-02':  {title: '世界湿地日'},
		'02-10':  {title: '国际气象节'},
		'02-14':  {title: '情人节'},
		
		'03-01':  {title: '国际海豹日'},
		'03-03':  {title: '全国爱耳日'},
		'03-07':  {title: '女生节'},
		'03-08':  {title: '国际劳动妇女节'},
		'03-09':  {title: '保护母亲河日'},
		'03-12':  {title: '植树节'},
		'03-14':  {title: '国际警察日'},
		'03-15':  {title: '国际消费者权益日'},
		'03-17':  {title: '国际航海日'},
		'03-18':  {title: '全国爱肝日'},
		'03-21':  {title: '世界森林日 & 世界儿歌日 & 世界睡眠日'},
		'03-22':  {title: '世界水日'},
		'03-23':  {title: '世界气象日'},
		'03-24':  {title: '世界防治结核病日'},
		
		'04-01':  {title: '愚人节'},
		'04-07':  {title: '世界卫生日'},
		'04-14':  {title: '黑色情人节'},
		'04-15':  {title: '国家安全教育日'},
		'04-22':  {title: '地球日'},
		'04-23':  {title: '世界读书日'},
		'04-24':  {title: '中国航天日'},
		'04-24':  {title: '知识产权日'},
		
		'05-01':  {title: '国际劳动节'},
		'05-04':  {title: '五四青年节'},
		'05-08':  {title: '世界红十字日'},
		'05-12':  {title: '国际护士节 & 防灾减灾日'},
		'05-15':  {title: '国际家庭日'},
		'05-18':  {title: '国际博物馆日'},
		'05-19':  {title: '中国旅游日'},
		'05-20':  {title: '全国学生营养日 & 网络情人节'},
		'05-21':  {title: '网络情人节'},
		'05-22':  {title: '国际生物多样性日'},
		'05-31':  {title: '世界无烟日'},
		
		'06-01':  {title: '儿童节'},
		'06-05':  {title: '世界环境日'},
		'06-06':  {title: '全国爱眼日'},
		'06-14':  {title: '世界献血者日'},
		'06-23':  {title: '国际奥林匹克日'},
		'06-25':  {title: '全国土地日'},
		'06-26':  {title: '国际禁毒日'},
		
		'07-01':  {title: '建党节 & 香港回归日'},
		'07-02':  {title: '国际体育记者日'},
		'07-11':  {title: '世界人口日'},
		
		'08-01':  {title: '建军节'},
		'08-03':  {title: '男人节'},
		'08-12':  {title: '国际青年节'},
		'08-19':  {title: '中国医师节'},
		'08-26':  {title: '全国律师咨询日'},
		
		'09-03':  {title: '中国人民抗日战争胜利纪念日'},
		'09-08':  {title: '国际扫盲日 & 国际新闻工作者日'},
		'09-10':  {title: '教师节'},
		'09-16':  {title: '国际臭氧层保护日 & 中国脑健康日'},
		'09-18':  {title: '九一八纪念日'},
		'09-20':  {title: '全国爱牙日'},
		'09-21':  {title: '国际和平日'},
		'09-27':  {title: '世界旅游日'},
		'09-30':  {title: '烈士纪念日'},
		
		'10-01':  {title: '国庆节'},
		'10-04':  {title: '世界动物日'},
		'10-05':  {title: '世界教师日'},
		'10-08':  {title: '全国高血压日'},
		'10-09':  {title: '世界邮政日'},
		'10-13':  {title: '世界保健日'},
		'10-14':  {title: '世界标准日'},
		'10-15':  {title: '国际盲人节'},
		'10-16':  {title: '世界粮食日'},
		'10-24':  {title: '联合国日'},
		'10-31':  {title: '万圣节前夜'},
		
		'11-01':  {title: '万圣节'},
		'11-08':  {title: '记者节'},
		'11-09':  {title: '消防宣传日'},
		'11-14':  {title: '世界糖尿病日'},
		'11-17':  {title: '国际大学生节'},
		
		'12-01':  {title: '世界艾滋病日'},
		'12-03':  {title: '国际残疾人日'},
		'12-04':  {title: '宪法日'},
		'12-09':  {title: '世界足球日'},
		'12-10':  {title: '世界人权日'},
		'12-11':  {title: '国际山岳日'},
		'12-13':  {title: '国家公祭日'},
		'12-15':  {title: '世界强化免疫日'},
		'12-24':  {title: '平安夜'},
		'12-25':  {title: '圣诞节'},
		
		
		'01-14':  {title: '胡叔生日'},
		'03-29':  {title: '胡生日'},
		'05-18':  {title: '霖生日'},
		'05-31':  {title: '轩生日'},
		'05-03':  {title: '宇生日'},
    },

    /** 农历节日 日期用1位数表示 */
    lfestival: {
		'12-30':  {title: '除夕'},
		'01-01':  {title: '春节'},
		'01-07':  {title: '人日'},
		'01-15':  {title: '元宵节'},
		'01-25':  {title: '填仓节'},
		'01-26':  {title: '生菜会'},
		'02-02':  {title: '龙抬头'},
		'02-15':  {title: '涅槃节'},
		'02-19':  {title: '观音诞'},
		'03-03':  {title: '上巳节'},
		'04-08':  {title: '浴佛节'},
		'05-05':  {title: '端午节'},
		'07-07':  {title: '七夕节'},
		'07-15':  {title: '中元节'},
		'08-15':  {title: '中秋节'},
		'09-09':  {title: '重阳节'},
		'10-01':  {title: '寒衣节'},
		'10-15':  {title: '下元节'},
		'12-08':  {title: '腊八节'},
		'12-24':  {title: '小年'},
		
		
		'03-19':  {title: '宇生日'},
		'08-16':  {title: '爸生日'},
		'10-16':  {title: '妈生日'},
    },
	
	/**  周节日 前2位代表月份，第3位是第几个星期，第4位是星期几 */
	efestival: {
		'01-47':  {title: '国际麻风节'},
		'03-41':  {title: '中小学生安全教育日'},
		'05-12':  {title: '世界防治哮喘日'},
		'05-27':  {title: '母亲节'},
        '06-37':  {title: '父亲节'},
		'09-37':  {title: '世界清洁地球日'},
		'10-15':  {title: '世界微笑日'},
		'11-44':  {title: '感恩节'},
    },

    /** 返回默认定义的阳历节日 */
    getFestival(){
      return this.festival
    },

    /** 返回默认定义的农历节日 */
    getLunarFestival(){
      return this.lfestival
    },

    /** 按照festival的格式输入数据，设置阳历节日 */
    setFestival(param={}){
      this.festival = param
    },

    /** 按照lfestival的格式输入数据，设置农历节日 */
    setLunarFestival(param={}){
      this.lfestival = param
    },
	
	/** 返回默认定义的周节日 */
    geteFestival(){
      return this.efestival
    },
	
	/** 按照festival的格式输入数据，设置周节日 */
    seteFestival(param={}){
      this.efestival = param
    },
	
	/** 公历每个月份的天数普通表 */
    solarMonth:[31,28,31,30,31,30,31,31,30,31,30,31],

    /** 天干地支之天干速查表 ["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"] */
    Gan:["\u7532","\u4e59","\u4e19","\u4e01","\u620a","\u5df1","\u5e9a","\u8f9b","\u58ec","\u7678"],

    /** 天干地支之地支速查表 ["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"] */
    Zhi:["\u5b50","\u4e11","\u5bc5","\u536f","\u8fb0","\u5df3","\u5348","\u672a","\u7533","\u9149","\u620c","\u4ea5"],

    /** 天干地支之地支速查表<=>生肖 ["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"] */
    Animals:["\u9f20","\u725b","\u864e","\u5154","\u9f99","\u86c7","\u9a6c","\u7f8a","\u7334","\u9e21","\u72d7","\u732a"],
	
    /** 24节气速查表 ["小寒","大寒","立春","雨水","惊蛰","春分","清明","谷雨","立夏","小满","芒种","夏至","小暑","大暑","立秋","处暑","白露","秋分","寒露","霜降","立冬","小雪","大雪","冬至"] */
    solarTerm:["\u5c0f\u5bd2","\u5927\u5bd2","\u7acb\u6625","\u96e8\u6c34","\u60ca\u86f0","\u6625\u5206","\u6e05\u660e","\u8c37\u96e8","\u7acb\u590f","\u5c0f\u6ee1","\u8292\u79cd","\u590f\u81f3","\u5c0f\u6691","\u5927\u6691","\u7acb\u79cb","\u5904\u6691","\u767d\u9732","\u79cb\u5206","\u5bd2\u9732","\u971c\u964d","\u7acb\u51ac","\u5c0f\u96ea","\u5927\u96ea","\u51ac\u81f3"],

    /** 1900-2100各年的24节气日期速查表 */
    sTermInfo:['9778397bd097c36b0b6fc9274c91aa','97b6b97bd19801ec9210c965cc920e','97bcf97c3598082c95f8c965cc920f',
              '97bd0b06bdb0722c965ce1cfcc920f','b027097bd097c36b0b6fc9274c91aa','97b6b97bd19801ec9210c965cc920e',
              '97bcf97c359801ec95f8c965cc920f','97bd0b06bdb0722c965ce1cfcc920f','b027097bd097c36b0b6fc9274c91aa',
              '97b6b97bd19801ec9210c965cc920e','97bcf97c359801ec95f8c965cc920f','97bd0b06bdb0722c965ce1cfcc920f',
              'b027097bd097c36b0b6fc9274c91aa','9778397bd19801ec9210c965cc920e','97b6b97bd19801ec95f8c965cc920f',
              '97bd09801d98082c95f8e1cfcc920f','97bd097bd097c36b0b6fc9210c8dc2','9778397bd197c36c9210c9274c91aa',
              '97b6b97bd19801ec95f8c965cc920e','97bd09801d98082c95f8e1cfcc920f','97bd097bd097c36b0b6fc9210c8dc2',
              '9778397bd097c36c9210c9274c91aa','97b6b97bd19801ec95f8c965cc920e','97bcf97c3598082c95f8e1cfcc920f',
              '97bd097bd097c36b0b6fc9210c8dc2','9778397bd097c36c9210c9274c91aa','97b6b97bd19801ec9210c965cc920e',
              '97bcf97c3598082c95f8c965cc920f','97bd097bd097c35b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa',
              '97b6b97bd19801ec9210c965cc920e','97bcf97c3598082c95f8c965cc920f','97bd097bd097c35b0b6fc920fb0722',
              '9778397bd097c36b0b6fc9274c91aa','97b6b97bd19801ec9210c965cc920e','97bcf97c359801ec95f8c965cc920f',
              '97bd097bd097c35b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa','97b6b97bd19801ec9210c965cc920e',
              '97bcf97c359801ec95f8c965cc920f','97bd097bd097c35b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa',
              '97b6b97bd19801ec9210c965cc920e','97bcf97c359801ec95f8c965cc920f','97bd097bd07f595b0b6fc920fb0722',
              '9778397bd097c36b0b6fc9210c8dc2','9778397bd19801ec9210c9274c920e','97b6b97bd19801ec95f8c965cc920f',
              '97bd07f5307f595b0b0bc920fb0722','7f0e397bd097c36b0b6fc9210c8dc2','9778397bd097c36c9210c9274c920e',
              '97b6b97bd19801ec95f8c965cc920f','97bd07f5307f595b0b0bc920fb0722','7f0e397bd097c36b0b6fc9210c8dc2',
              '9778397bd097c36c9210c9274c91aa','97b6b97bd19801ec9210c965cc920e','97bd07f1487f595b0b0bc920fb0722',
              '7f0e397bd097c36b0b6fc9210c8dc2','9778397bd097c36b0b6fc9274c91aa','97b6b97bd19801ec9210c965cc920e',
              '97bcf7f1487f595b0b0bb0b6fb0722','7f0e397bd097c35b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa',
              '97b6b97bd19801ec9210c965cc920e','97bcf7f1487f595b0b0bb0b6fb0722','7f0e397bd097c35b0b6fc920fb0722',
              '9778397bd097c36b0b6fc9274c91aa','97b6b97bd19801ec9210c965cc920e','97bcf7f1487f531b0b0bb0b6fb0722',
              '7f0e397bd097c35b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa','97b6b97bd19801ec9210c965cc920e',
              '97bcf7f1487f531b0b0bb0b6fb0722','7f0e397bd07f595b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa',
              '97b6b97bd19801ec9210c9274c920e','97bcf7f0e47f531b0b0bb0b6fb0722','7f0e397bd07f595b0b0bc920fb0722',
              '9778397bd097c36b0b6fc9210c91aa','97b6b97bd197c36c9210c9274c920e','97bcf7f0e47f531b0b0bb0b6fb0722',
              '7f0e397bd07f595b0b0bc920fb0722','9778397bd097c36b0b6fc9210c8dc2','9778397bd097c36c9210c9274c920e',
              '97b6b7f0e47f531b0723b0b6fb0722','7f0e37f5307f595b0b0bc920fb0722','7f0e397bd097c36b0b6fc9210c8dc2',
              '9778397bd097c36b0b70c9274c91aa','97b6b7f0e47f531b0723b0b6fb0721','7f0e37f1487f595b0b0bb0b6fb0722',
              '7f0e397bd097c35b0b6fc9210c8dc2','9778397bd097c36b0b6fc9274c91aa','97b6b7f0e47f531b0723b0b6fb0721',
              '7f0e27f1487f595b0b0bb0b6fb0722','7f0e397bd097c35b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa',
              '97b6b7f0e47f531b0723b0b6fb0721','7f0e27f1487f531b0b0bb0b6fb0722','7f0e397bd097c35b0b6fc920fb0722',
              '9778397bd097c36b0b6fc9274c91aa','97b6b7f0e47f531b0723b0b6fb0721','7f0e27f1487f531b0b0bb0b6fb0722',
              '7f0e397bd097c35b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa','97b6b7f0e47f531b0723b0b6fb0721',
              '7f0e27f1487f531b0b0bb0b6fb0722','7f0e397bd07f595b0b0bc920fb0722','9778397bd097c36b0b6fc9274c91aa',
              '97b6b7f0e47f531b0723b0787b0721','7f0e27f0e47f531b0b0bb0b6fb0722','7f0e397bd07f595b0b0bc920fb0722',
              '9778397bd097c36b0b6fc9210c91aa','97b6b7f0e47f149b0723b0787b0721','7f0e27f0e47f531b0723b0b6fb0722',
              '7f0e397bd07f595b0b0bc920fb0722','9778397bd097c36b0b6fc9210c8dc2','977837f0e37f149b0723b0787b0721',
              '7f07e7f0e47f531b0723b0b6fb0722','7f0e37f5307f595b0b0bc920fb0722','7f0e397bd097c35b0b6fc9210c8dc2',
              '977837f0e37f14998082b0787b0721','7f07e7f0e47f531b0723b0b6fb0721','7f0e37f1487f595b0b0bb0b6fb0722',
              '7f0e397bd097c35b0b6fc9210c8dc2','977837f0e37f14998082b0787b06bd','7f07e7f0e47f531b0723b0b6fb0721',
              '7f0e27f1487f531b0b0bb0b6fb0722','7f0e397bd097c35b0b6fc920fb0722','977837f0e37f14998082b0787b06bd',
              '7f07e7f0e47f531b0723b0b6fb0721','7f0e27f1487f531b0b0bb0b6fb0722','7f0e397bd097c35b0b6fc920fb0722',
              '977837f0e37f14998082b0787b06bd','7f07e7f0e47f531b0723b0b6fb0721','7f0e27f1487f531b0b0bb0b6fb0722',
              '7f0e397bd07f595b0b0bc920fb0722','977837f0e37f14998082b0787b06bd','7f07e7f0e47f531b0723b0b6fb0721',
              '7f0e27f1487f531b0b0bb0b6fb0722','7f0e397bd07f595b0b0bc920fb0722','977837f0e37f14998082b0787b06bd',
              '7f07e7f0e47f149b0723b0787b0721','7f0e27f0e47f531b0b0bb0b6fb0722','7f0e397bd07f595b0b0bc920fb0722',
              '977837f0e37f14998082b0723b06bd','7f07e7f0e37f149b0723b0787b0721','7f0e27f0e47f531b0723b0b6fb0722',
              '7f0e397bd07f595b0b0bc920fb0722','977837f0e37f14898082b0723b02d5','7ec967f0e37f14998082b0787b0721',
              '7f07e7f0e47f531b0723b0b6fb0722','7f0e37f1487f595b0b0bb0b6fb0722','7f0e37f0e37f14898082b0723b02d5',
              '7ec967f0e37f14998082b0787b0721','7f07e7f0e47f531b0723b0b6fb0722','7f0e37f1487f531b0b0bb0b6fb0722',
              '7f0e37f0e37f14898082b0723b02d5','7ec967f0e37f14998082b0787b06bd','7f07e7f0e47f531b0723b0b6fb0721',
              '7f0e37f1487f531b0b0bb0b6fb0722','7f0e37f0e37f14898082b072297c35','7ec967f0e37f14998082b0787b06bd',
              '7f07e7f0e47f531b0723b0b6fb0721','7f0e27f1487f531b0b0bb0b6fb0722','7f0e37f0e37f14898082b072297c35',
              '7ec967f0e37f14998082b0787b06bd','7f07e7f0e47f531b0723b0b6fb0721','7f0e27f1487f531b0b0bb0b6fb0722',
              '7f0e37f0e366aa89801eb072297c35','7ec967f0e37f14998082b0787b06bd','7f07e7f0e47f149b0723b0787b0721',
              '7f0e27f1487f531b0b0bb0b6fb0722','7f0e37f0e366aa89801eb072297c35','7ec967f0e37f14998082b0723b06bd',
              '7f07e7f0e47f149b0723b0787b0721','7f0e27f0e47f531b0723b0b6fb0722','7f0e37f0e366aa89801eb072297c35',
              '7ec967f0e37f14998082b0723b06bd','7f07e7f0e37f14998083b0787b0721','7f0e27f0e47f531b0723b0b6fb0722',
              '7f0e37f0e366aa89801eb072297c35','7ec967f0e37f14898082b0723b02d5','7f07e7f0e37f14998082b0787b0721',
              '7f07e7f0e47f531b0723b0b6fb0722','7f0e36665b66aa89801e9808297c35','665f67f0e37f14898082b0723b02d5',
              '7ec967f0e37f14998082b0787b0721','7f07e7f0e47f531b0723b0b6fb0722','7f0e36665b66a449801e9808297c35',
              '665f67f0e37f14898082b0723b02d5','7ec967f0e37f14998082b0787b06bd','7f07e7f0e47f531b0723b0b6fb0721',
              '7f0e36665b66a449801e9808297c35','665f67f0e37f14898082b072297c35','7ec967f0e37f14998082b0787b06bd',
              '7f07e7f0e47f531b0723b0b6fb0721','7f0e26665b66a449801e9808297c35','665f67f0e37f1489801eb072297c35',
              '7ec967f0e37f14998082b0787b06bd','7f07e7f0e47f531b0723b0b6fb0721','7f0e27f1487f531b0b0bb0b6fb0722'],

    /** 数字转中文速查表 ['日','一','二','三','四','五','六','七','八','九','十'] */
    nStr1:["\u65e5","\u4e00","\u4e8c","\u4e09","\u56db","\u4e94","\u516d","\u4e03","\u516b","\u4e5d","\u5341"],

    /** 日期转农历称呼速查表 ['初','十','廿','卅'] */
    nStr2:["\u521d","\u5341","\u5eff","\u5345"],

    /** 月份转农历称呼速查表 ['正','一','二','三','四','五','六','七','八','九','十','冬','腊'] */
    nStr3:["\u6b63","\u4e8c","\u4e09","\u56db","\u4e94","\u516d","\u4e03","\u516b","\u4e5d","\u5341","\u51ac","\u814a"],

    /** 返回农历y年一整年的总天数 var count = calendar.lYearDays(1987) ;//count=387 */
    lYearDays:function(y) {
        var i, sum = 348;
        for(i=0x8000; i>0x8; i>>=1) { sum += (calendar.lunarInfo[y-1900] & i)? 1: 0; }
        return(sum+calendar.leapDays(y));
    },

    /** 返回农历y年闰月是哪个月；若y年没有闰月 则返回0 (0-12) var leapMonth = calendar.leapMonth(1987) ;//leapMonth=6 */
    leapMonth:function(y) { //闰字编码 \u95f0
        return(calendar.lunarInfo[y-1900] & 0xf);
    },

    /** 返回农历y年闰月的天数 若该年没有闰月则返回0 (0、29、30) var leapMonthDay = calendar.leapDays(1987) ;//leapMonthDay=29 */
    leapDays:function(y) {
        if(calendar.leapMonth(y))  { 
            return((calendar.lunarInfo[y-1900] & 0x10000)? 30: 29); 
        }
        return(0);
    },

    /** 返回农历y年m月（非闰月）的总天数，计算m为闰月时的天数请使用leapDays方法 (-1、29、30) var MonthDay = calendar.monthDays(1987,9) ;//MonthDay=29 */
    monthDays:function(y,m) {
        if(m>12 || m<1) {return -1}//月份参数从1至12，参数错误返回-1
        return( (calendar.lunarInfo[y-1900] & (0x10000>>m))? 30: 29 );
    },

    /** 返回公历(!)y年m月的天数 (-1、28、29、30、31) var solarMonthDay = calendar.leapDays(1987) ;//solarMonthDay=30 */
    solarDays:function(y,m) {
        if(m>12 || m<1) {return -1} //若参数错误 返回-1
        var ms = m-1;
        if(ms==1) { //2月份的闰平规律测算后确认返回28或29
            return(((y%4 == 0) && (y%100 != 0) || (y%400 == 0))? 29: 28);
        }else {
            return(calendar.solarMonth[ms]);
        }
    },

    /** 农历年份转换为干支纪年 lYear 农历年的年份数 */
    toGanZhiYear:function(lYear) {
        var ganKey = (lYear - 3) % 10;
        var zhiKey = (lYear - 3) % 12;
        if(ganKey == 0) ganKey = 10;//如果余数为0则为最后一个天干
        if(zhiKey == 0) zhiKey = 12;//如果余数为0则为最后一个地支
        return calendar.Gan[ganKey-1] + calendar.Zhi[zhiKey-1];
    },

    /** 公历月、日判断所属星座 */
    toAstro:function(cMonth,cDay) {
        var s   = "\u9b54\u7faf\u6c34\u74f6\u53cc\u9c7c\u767d\u7f8a\u91d1\u725b\u53cc\u5b50\u5de8\u87f9\u72ee\u5b50\u5904\u5973\u5929\u79e4\u5929\u874e\u5c04\u624b\u9b54\u7faf";
        var arr = [20,19,21,21,21,22,23,23,23,23,22,22];
        return s.substr(cMonth*2 - (cDay < arr[cMonth-1] ? 2 : 0),2) + "\u5ea7";//座
    },

    /** 传入offset偏移量返回干支 相对甲子的偏移量 */
    toGanZhi:function(offset) {
        return calendar.Gan[offset%10] + calendar.Zhi[offset%12];
    },

    /** 传入公历(!)y年获得该年第n个节气的公历日期 y公历年(1900-2100)；n二十四节气中的第几个节气(1~24)；从n=1(小寒)算起 var _24 = calendar.getTerm(1987,3) ;//_24=4;意即1987年2月4日立春 */
    getTerm:function(y,n) {
        if(y<1900 || y>2100) {return -1;}
        if(n<1 || n>24) {return -1;}
        var _table = calendar.sTermInfo[y-1900];
        var _info = [
            parseInt('0x'+_table.substr(0,5)).toString() ,
            parseInt('0x'+_table.substr(5,5)).toString(),
            parseInt('0x'+_table.substr(10,5)).toString(),
            parseInt('0x'+_table.substr(15,5)).toString(),
            parseInt('0x'+_table.substr(20,5)).toString(),
            parseInt('0x'+_table.substr(25,5)).toString()
        ];
        var _calday = [
            _info[0].substr(0,1),
            _info[0].substr(1,2),
            _info[0].substr(3,1),
            _info[0].substr(4,2),
            
            _info[1].substr(0,1),
            _info[1].substr(1,2),
            _info[1].substr(3,1),
            _info[1].substr(4,2),
            
            _info[2].substr(0,1),
            _info[2].substr(1,2),
            _info[2].substr(3,1),
            _info[2].substr(4,2),
            
            _info[3].substr(0,1),
            _info[3].substr(1,2),
            _info[3].substr(3,1),
            _info[3].substr(4,2),
            
            _info[4].substr(0,1),
            _info[4].substr(1,2),
            _info[4].substr(3,1),
            _info[4].substr(4,2),
            
            _info[5].substr(0,1),
            _info[5].substr(1,2),
            _info[5].substr(3,1),
            _info[5].substr(4,2),
        ];
        return parseInt(_calday[n-1]);
    },

    /** 传入农历数字月份返回汉语通俗表示法 var cnMonth = calendar.toChinaMonth(12) ;//cnMonth='腊月' */
    toChinaMonth:function(m) { // 月 => \u6708
        if(m>12 || m<1) {return -1} //若参数错误 返回-1
        var s = calendar.nStr3[m-1];
		//s+= "\u6708";//加上月字
        return s;
    },

    /** 传入农历日期数字返回汉字表示法 var cnDay = calendar.toChinaDay(21) ;//cnMonth='廿一' */
    toChinaDay:function(d){ //日 => \u65e5
        var s;
        switch (d) {
            case 10:
            s = '\u521d\u5341'; break;
        case 20:
            s = '\u4e8c\u5341'; break;
            break;
        case 30:
            s = '\u4e09\u5341'; break;
            break;
        default :
            s = calendar.nStr2[Math.floor(d/10)];
            s += calendar.nStr1[d%10];
        }
        return(s);
    },

    /** 年份转生肖[!仅能大致转换] => 精确划分生肖分界线是“立春” var animal = calendar.getAnimal(1987) ;//animal='兔' */
    getAnimal: function(y) {
        return calendar.Animals[(y - 4) % 12]
    },

    /** 传入阳历年月日获得详细的公历、农历object信息 <=>JSON console.log(calendar.solar2lunar(1987,11,01)); */
    solar2lunar:function (y,m,d) { //参数区间1900.1.31~2100.12.31
        //年份限定、上限
        if(y<1900 || y>2100) {
            return -1;// undefined转换为数字变为NaN
        }
        //公历传参最下限
        if(y==1900&&m==1&&d<31) {
            return -1;
        }
        //未传参  获得当天
        if(!y) {
            var objDate = new Date();
        }else {
            var objDate = new Date(y,parseInt(m)-1,d)
        }
        var i, leap=0, temp=0;
        //修正ymd参数
        var y = objDate.getFullYear(),//年
            m = objDate.getMonth()+1,//月
            d = objDate.getDate(),//日
			m = solar2lunar(m)
			d = solar2lunar(d)
			
		//获取当前时间
        var hwsobjDate = new Date();
		var h = hwsobjDate.getHours()//时
		var w = hwsobjDate.getMinutes()//分
		var s = hwsobjDate.getSeconds()//秒
			h = solar2lunar(h)
			w = solar2lunar(w)
			s = solar2lunar(s)
		var TS_sc = Math.floor(((h+1)%24)/2);//时辰
	    var TS_str = "子丑寅卯辰巳午未申酉戌亥"[TS_sc]+"时";
		

		
        var offset = (Date.UTC(objDate.getFullYear(),objDate.getMonth(),objDate.getDate()) - Date.UTC(1900,0,31))/86400000;
        for(i=1900; i<2101 && offset>0; i++) {
            temp    = calendar.lYearDays(i);
            offset -= temp;
        }
        if(offset<0) {
            offset+=temp; i--;
        }
		
		function solar2lunar(i){// 填充零
			if (i<10) 
			{i="0" + i}
			return i
		}

        //是否今天
        var isTodayObj = new Date(),
            isToday    = false;
        if(isTodayObj.getFullYear()==y && isTodayObj.getMonth()+1==m && isTodayObj.getDate()==d) {
            isToday = true;
        }
        //星期几
        var nWeek = objDate.getDay(),
           cWeek  = calendar.nStr1[nWeek];
        //数字表示周几顺应天朝周一开始的惯例
        if(nWeek==0) {
            nWeek = 7;
        }
		
		//周节日计算//第几个星期
		var getMonthWeek = Math.ceil(d / 7)

        //农历年
        var year   = i;
        var leap   = calendar.leapMonth(i); //闰哪个月
        var isLeap = false;
        
        //效验闰月
        for(i=1; i<13 && offset>0; i++) {
            //闰月
            if(leap>0 && i==(leap+1) && isLeap==false){ 
                --i;
                isLeap = true; temp = calendar.leapDays(year); //计算农历闰月天数
            }
            else{
                temp = calendar.monthDays(year, i);//计算农历普通月天数
            }
            //解除闰月
            if(isLeap==true && i==(leap+1)) { isLeap = false; }
            offset -= temp;
        }
        // 闰月导致数组下标重叠取反
        if(offset==0 && leap>0 && i==leap+1)
        {
            if(isLeap){
                isLeap = false;
            }else{ 
                isLeap = true; --i;
            }
        }
        if(offset<0)
        {
            offset += temp; --i;
        }
        //农历月
        var month      = i;
        //农历日
        var day        = offset + 1;
		
		    month = lunar2solar(month)
			day = lunar2solar(day)
		function lunar2solar(i){// 填充零
			if (i<10) 
			{i="0" + i}
			return i
		}
        //天干地支处理
        var sm         = m-1;
        var gzY        = calendar.toGanZhiYear(year);
        
        // 当月的两个节气
        // bugfix-2017-7-24 11:03:38 use lunar Year Param `y` Not `year`
        var firstNode  = calendar.getTerm(y,(m*2-1));//返回当月「节」为几日开始
        var secondNode = calendar.getTerm(y,(m*2));//返回当月「节」为几日开始

        // 依据12节气修正干支月
        var gzM        = calendar.toGanZhi((y-1900)*12+m+11);
        if(d>=firstNode) {
            gzM        = calendar.toGanZhi((y-1900)*12+m+12);
        }
        
        //传入的日期的节气与否
        var isTerm = false;
        var Term   = null;
        if(firstNode==d) {
            isTerm  = true;
            Term    = calendar.solarTerm[m*2-2];
        }
        if(secondNode==d) {
            isTerm  = true;
            Term    = calendar.solarTerm[m*2-1];
        }
        //日柱 当月一日与 1900/1/1 相差天数
        var dayCyclical = Date.UTC(y,sm,1,0,0,0,0)/86400000+25567+10;
        var gzD         = calendar.toGanZhi(dayCyclical+d-1);
        //该日期所属的星座
        var astro       = calendar.toAstro(m,d);
        
        var Time = h+':'+w+':'+s
        var solarDate = y+'-'+m+'-'+d
        var lunarDate = year+'-'+month+'-'+day

		var efestival = this.efestival
        var festival = this.festival
        var lfestival = this.lfestival

		var efestivalDate = m+'-'+getMonthWeek+nWeek
        var festivalDate = m+'-'+d
        var lunarFestivalDate = month+'-'+day

        return {
          date: solarDate,
          lunarDate: lunarDate,
		  efestival: efestival[efestivalDate] ? efestival[efestivalDate].title : null,//周节日
          festival: festival[festivalDate] ? festival[festivalDate].title : null,//阳历节日
          lunarFestival: lfestival[lunarFestivalDate] ? lfestival[lunarFestivalDate].title : null,//农历节日
          'lYear':year,
          'lMonth':month,
          'lDay':day,
          'Animal':this.getAnimal(year),
          'IMonthCn':(isLeap?'\u95f0':'')+this.toChinaMonth(month),
          'IDayCn':this.toChinaDay(day),
          'cYear':y+'\u5e74',//年
          'cMonth':m+'\u6708',//月
          'cDay':d+'\u65e5',//日
          'gzYear':gzY,
          'gzMonth':gzM,
          'gzDay':gzD,
          'isToday':isToday,
          'isLeap':isLeap,
          'nWeek':nWeek,
          'TS_ncWeek':'\u661f\u671f'+cWeek,//星期
          'isTerm':isTerm,
          'TS_Term':Term,//节气
          'TS_astro':astro,//星座
		  'TS_cYear':y+'\u5e74'+m+'\u6708'+d+'\u65e5',//阳历 年月日
		  'TS_Time':h+':'+w+':'+s,//时分秒
		  'TS_gzYear':gzY+'(<b>'+this.getAnimal(year)+'</b>)\u5e74',//农历 年
		  'TS_gzMonth':gzM+'(<b>'+(isLeap?'\u95f0':'')+this.toChinaMonth(month)+'</b>)\u6708',//农历 月
		  'TS_gzDay':gzD+'(<b>'+this.toChinaDay(day)+'</b>)\u65e5',//农历 日
		  'TS_str':TS_str,//时辰
        };
    },

    /** 传入农历年月日以及传入的月份是否闰月获得详细的公历、农历object信息 <=>JSON [如果是农历闰月第四个参数赋值true即可] console.log(calendar.lunar2solar(1987,9,10)); */
    lunar2solar:function(y,m,d,isLeapMonth) {   //参数区间1900.1.31~2100.12.1
        var isLeapMonth = !!isLeapMonth;
        var leapOffset  = 0;
        var leapMonth   = calendar.leapMonth(y);
        var leapDay     = calendar.leapDays(y);
        if(isLeapMonth&&(leapMonth!=m)) {return -1;}//传参要求计算该闰月公历 但该年得出的闰月与传参的月份并不同
        if(y==2100&&m==12&&d>1 || y==1900&&m==1&&d<31) {return -1;}//超出了最大极限值 
        var day  = calendar.monthDays(y,m); 
        var _day = day;
        //bugFix 2016-9-25 
        //if month is leap, _day use leapDays method 
        if(isLeapMonth) {
            _day = calendar.leapDays(y,m);
        }
        if(y < 1900 || y > 2100 || d > _day) {return -1;}//参数合法性效验
        
        //计算农历的时间差
        var offset = 0;
        for(var i=1900;i<y;i++) {
            offset+=calendar.lYearDays(i);
        }
        var leap = 0,isAdd= false;
        for(var i=1;i<m;i++) {
            leap = calendar.leapMonth(y);
            if(!isAdd) {//处理闰月
                if(leap<=i && leap>0) {
                    offset+=calendar.leapDays(y);isAdd = true;
                }
            }
            offset+=calendar.monthDays(y,i);
        }
        //转换闰月农历 需补充该年闰月的前一个月的时差
        if(isLeapMonth) {offset+=day;}
        //1900年农历正月一日的公历时间为1900年1月30日0时0分0秒(该时间也是本农历的最开始起始点)
        var stmap   =   Date.UTC(1900,1,30,0,0,0);
        var calObj  =   new Date((offset+d-31)*86400000+stmap);
        var cY      =   calObj.getUTCFullYear();
        var cM      =   calObj.getUTCMonth()+1;
        var cD      =   calObj.getUTCDate();

        return calendar.solar2lunar(cY,cM,cD);
    }
};

function startTime(){
    var lunar = calendar.solar2lunar();
    document.getElementById('TS-date00').innerHTML = lunar.TS_cYear//年月日
    document.getElementById('TS-date01').innerHTML = lunar.TS_ncWeek//星期
    document.getElementById('TS-date02').innerHTML = lunar.TS_Time//时间
    document.getElementById('TS-date03').innerHTML = lunar.TS_gzYear//阴历 年
	document.getElementById('TS-date04').innerHTML = lunar.TS_gzMonth//阴历 月
	document.getElementById('TS-date05').innerHTML = lunar.TS_gzDay//阴历 日
    document.getElementById('TS-date06').innerHTML = lunar.TS_str//时辰
    document.getElementById('TS-date07').innerHTML = lunar.TS_astro//狮子座 
    document.getElementById('TS-date08').innerHTML = lunar.TS_Term//节气
	document.getElementById('TS-date09').innerHTML = lunar.efestival//周节日
	document.getElementById('TS-date10').innerHTML = lunar.festival//阳历节日
	document.getElementById('TS-date11').innerHTML = lunar.lunarFestival//农历节日
}
setInterval(function(){
startTime();
},1000);