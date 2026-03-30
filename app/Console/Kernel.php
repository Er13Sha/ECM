<?php

namespace App\Console;

use App\Http\Controllers\NotificationController;
use App\Models\Employee;
use App\Models\Feed;
use App\Models\Polling;
use App\Models\PollingChoice;
use Carbon\Carbon;
use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Console\Kernel as ConsoleKernel;
use Illuminate\Support\Facades\DB;

class Kernel extends ConsoleKernel
{
    /**
     * Define the application's command schedule.
     *
     * @param \Illuminate\Console\Scheduling\Schedule $schedule
     * @return void
     */
    protected function schedule(Schedule $schedule)
    {

        $schedule->call(function () {
            $polling_choices = PollingChoice::where('blocked', 0)->where('attempt', 0)->get();

            foreach ($polling_choices as $choice){
                $polling = Polling::find($choice->polling_id);
                if($polling && $polling->type === 'Тест' && $choice->blocked === 0) {
                    $polling_choice = PollingChoice::find($choice->id);
                    if ($polling_choice->expiration_date < Carbon::now()->timestamp) {
                        $polling_choice->attempt = 3;
                        $polling_choice->expiration_date = 0;
                        $polling_choice->save();

                        app(NotificationController::class)->store($polling->type);
                    }
                }
            }

        })->daily();

        $schedule->call(function () {

            $backgrounds = [
                'back1',
                'back2',
                'back3',
            ];

            $background = $backgrounds[array_rand($backgrounds)];

            $text_kz = file_get_contents(public_path().'/templates/birthday_kz.html');
            $text_ru = file_get_contents(public_path().'/templates/birthday_ru.html');
            $employees = Employee::where(DB::raw("(DATE_FORMAT(FROM_UNIXTIME(birthdate),'%m-%d'))"), Carbon::now()->format('m-d'))->get();
            if (count($employees) > 0) {
                foreach ($employees as $item) {
                    if($item->department_id !== 28) {
                        if ($item->birthdate || $item->birthdate !== 0) {
                            $feed_count = Feed::where('feed_category_id', 3)->where('employee_id', $item->id)->whereDate('created_at', Carbon::today());
                            $middlename = ($item->middlename) ? $item->middlename : '';
                            $fullname = $item->lastname . ' ' . $item->firstname . ' ' . $middlename;

                            if ($feed_count->count() === 0) {
                                $content = '<div style="color:#1f1f44;"><div style="font-style:italic; font-size: 16px; text-align:left;"><b>Құрметті ' . $fullname . '!</b></div><br>';
                                $content .= $text_kz . '<br>';
                                $content .= '<div style="font-style:italic; font-size: 16px;text-align:left;"><b>Уважаемый(ая) ' . $fullname . '!</b></div><br>';
                                $content .= $text_ru . '</div>';

                                $feed = new Feed();
                                $feed->feed_category_id = 3;
                                $feed->employee_id = $item->id;
                                $feed->user = 1;
                                $feed->chat = 1;
                                $feed->imageBack = 0;
                                $feed->imageBack = 0;
                                $feed->publish = 1;
                                $feed->text = $content;
                                $feed->background = $background;
                                $feed->save();
                            }
                        }
                    }
                }
            }
        })->daily();
    }

    /**
     * Register the commands for the application.
     *
     * @return void
     */
    protected function commands()
    {
        $this->load(__DIR__ . '/Commands');

        require base_path('routes/console.php');
    }
}
