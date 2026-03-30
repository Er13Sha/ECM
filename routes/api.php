<?php

use App\Http\Controllers\AgendaController;
use App\Http\Controllers\AgendaProtocolController;
use App\Http\Controllers\AgentController;
use App\Http\Controllers\Application\ApplicationCommentController;
use App\Http\Controllers\Application\ApplicationController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\DocsAgencyController;
use App\Http\Controllers\DocsContract\DocsContractController;
use App\Http\Controllers\DocsLearning\LearningMaterialsController;
use App\Http\Controllers\DocsTemplate\DocsTemplateController;
use App\Http\Controllers\DocsTrust\DocsTrustController;
use App\Http\Controllers\DocsTypeController;
use App\Http\Controllers\Employee\EmployeeController;
use App\Http\Controllers\ExportController;
use App\Http\Controllers\Feed\FeedController;
use App\Http\Controllers\FeedLikeController;
use App\Http\Controllers\FullCycle\FullCycleController;
use App\Http\Controllers\Gallery\GalleryCatalogController;
use App\Http\Controllers\Gallery\GalleryController;
use App\Http\Controllers\Knowledge\KnowledgeController;
use App\Http\Controllers\MailController;
use App\Http\Controllers\MainEvent\MainEventController;
use App\Http\Controllers\NotaryController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\NPALinkController;
use App\Http\Controllers\Polling\PollingChoiceController;
use App\Http\Controllers\Polling\PollingController;
use App\Http\Controllers\ProfessionController;
use App\Http\Controllers\Project\ProjectChatController;
use App\Http\Controllers\Project\ProjectController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\StatusController;
use App\Http\Controllers\User\UserController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::group(['middleware' => ['auth:sanctum']], function () {

    Route::post('mail/get', [MailController::class, 'getMessagesFromMail']);

    Route::post('user', [AuthController::class, 'getUser']);

    Route::post('logout', [AuthController::class, 'logout']);
    Route::post('user/{id}/update', [AuthController::class, 'update']);
    Route::post('user/{id}/get', [UserController::class, 'get']);
    Route::post('user/{id}/update/password', [AuthController::class, 'updatePassword']);

    Route::prefix('employee')->group(function () {
        Route::post('/{id}/update', [EmployeeController::class, 'update']);
        Route::group(['middleware' => ['permission:create_user']], function () {
            Route::post('/store', [EmployeeController::class, 'store']);
            Route::post('/{id}/delete', [EmployeeController::class, 'destroy']);
        });
        Route::post('/count', [EmployeeController::class, 'countEmployee']);
        Route::post('/all', [EmployeeController::class, 'all']);
        Route::post('/list', [EmployeeController::class, 'list']);
        Route::post('/names', [EmployeeController::class, 'getName']);
        Route::post('/{id}/get', [EmployeeController::class, 'get']);
        Route::post('/status/all', [EmployeeController::class, 'status']);
        Route::post('/birthday/month', [EmployeeController::class, 'birthday']);
        Route::post('/{id}/avatar/remove', [EmployeeController::class, 'removeAvatar']);
        Route::post('/{id}/avatar/store', [EmployeeController::class, 'storeAvatar']);
    });

    Route::prefix('application')->group(function () {
        Route::post('/list', [ApplicationController::class, 'getAll']);
        Route::post('/store', [ApplicationController::class, 'store']);
        Route::post('/{id}/update', [ApplicationController::class, 'update']);
        Route::post('/{id}/get', [ApplicationController::class, 'getById']);
        Route::post('/{id}/delete', [ApplicationController::class, 'delete']);

        Route::post('/category/all', [ApplicationController::class, 'category']);

        Route::post('/{id}/comment/send', [ApplicationCommentController::class, 'create']);
        Route::post('/{id}/comment/get', [ApplicationCommentController::class, 'get']);
    });

    Route::post('event/all', [MainEventController::class, 'allEvents']);
    Route::post('event/get', [MainEventController::class, 'getEvents']);
    Route::post('event/{id}/info', [MainEventController::class, 'get']);
    Route::post('event/{id}/info/update', [MainEventController::class, 'update']);
    Route::post('event/store', [MainEventController::class, 'store']);
    Route::post('event/{id}/delete', [MainEventController::class, 'deleteEventsEmployee']);
    Route::post('event/employee/all', [MainEventController::class, 'allEventsEmployee']);
    Route::post('event/employee/get', [MainEventController::class, 'getEventsEmployee']);
    Route::post('event/status/all', [MainEventController::class, 'statuses']);

    Route::group(['middleware' => ['permission:create_feed']], function () {
        Route::post('feed/store', [FeedController::class, 'store']);
        Route::post('feed/{id}/update', [FeedController::class, 'update']);
        Route::post('feed/{id}/delete', [FeedController::class, 'destroy']);
        Route::post('feed/{id}/banner/delete', [FeedController::class, 'deleteBanner']);
        Route::post('feed/{id}/file/delete', [FeedController::class, 'deleteFile']);
    });

    Route::post('feed/all', [FeedController::class, 'all']);
    Route::post('feed/list', [FeedController::class, 'list']);
    Route::post('feed/last', [FeedController::class, 'last']);
    Route::post('feed/{id}/get', [FeedController::class, 'get']);
    Route::post('feed/category', [FeedController::class, 'category']);
    Route::post('feed_like/get', [FeedLikeController::class, 'get']);
    Route::post('feed_like/store', [FeedLikeController::class, 'store']);

    Route::post('message/send/feed', [FeedController::class, 'sendMessage']);
    Route::post('message/delete/feed/{id}', [FeedController::class, 'deleteMessage']);
    Route::post('message/get/feed', [FeedController::class, 'getMessage']);

    Route::post('docs/type/all', [DocsTypeController::class, 'all']);
    Route::post('docs/agency/all', [DocsAgencyController::class, 'all']);

    Route::post('docs/template/store', [DocsTemplateController::class, 'store']);
    Route::post('docs/template/list', [DocsTemplateController::class, 'list']);
    Route::post('docs/template/{id}/update', [DocsTemplateController::class, 'uploadDoc']);
    Route::post('docs/template/{id}/get', [DocsTemplateController::class, 'get']);
    Route::post('docs/template/{id}/library', [DocsTemplateController::class, 'library']);
    Route::post('docs/template/{id}/delete', [DocsTemplateController::class, 'destroy']);

    Route::prefix('knowledge')->group(function () {
        Route::group(['middleware' => ['permission:create_knowledge']], function () {
            Route::post('/store', [KnowledgeController::class, 'store']);
            Route::post('/{id}/update', [KnowledgeController::class, 'update']);
            Route::post('/{id}/delete', [KnowledgeController::class, 'destroy']);
            Route::post('/{id}/delete_file', [KnowledgeController::class, 'destroy_file']);
            Route::post('/{id}/fields', [KnowledgeController::class, 'updateFields']);
            Route::post('/{id}/expired', [KnowledgeController::class, 'expired']);
        });
        Route::post('/viewer/store', [KnowledgeController::class, 'storeViewer']);
        Route::post('/list', [KnowledgeController::class, 'list']);
        Route::post('/{id}/get', [KnowledgeController::class, 'get']);
        Route::post('/{id}/library', [KnowledgeController::class, 'history']);
        Route::post('/{id}/image/docs/get', [KnowledgeController::class, 'getDocsImage']);

    });

    Route::post('docs/trust/list', [DocsTrustController::class, 'list']);
    Route::post('docs/trust/additional/list', [DocsTrustController::class, 'additional']);
    Route::get('docs/trust/catalog', [DocsTrustController::class, 'getCatalog']);
    Route::get('docs/trust/catalog/{year}', [DocsTrustController::class, 'getCatalogYear']);


    Route::post('docs/trust/catalog', [DocsTrustController::class, 'catalog']);

    Route::post('docs/trust/store', [DocsTrustController::class, 'store']);
    Route::post('docs/trust/{id}/delete', [DocsTrustController::class, 'destroy']);
    Route::post('docs/trust/{id}/get', [DocsTrustController::class, 'get']);
    Route::post('docs/trust/{id}/history', [DocsTrustController::class, 'history']);
    Route::post('docs/trust/{id}/update', [DocsTrustController::class, 'update']);

    Route::post('docs/contract/store', [DocsContractController::class, 'store']);
    Route::post('docs/contract/list', [DocsContractController::class, 'list']);
    Route::post('docs/contract/catalog', [DocsContractController::class, 'catalog']);

    Route::post('docs/contract/{id}/delete', [DocsContractController::class, 'delete']);
    Route::post('docs/contract/{id}/get', [DocsContractController::class, 'get']);
    Route::post('docs/contract/{id}/update', [DocsContractController::class, 'update']);

    Route::get('export/docs/contract', [ExportController::class, 'docs_contract_export']);
    Route::post('agent/list', [AgentController::class, 'list']);
    Route::post('agent/store', [AgentController::class, 'store']);

    Route::post('docs/contract/payment/store', [DocsContractController::class, 'storePayment']);
    Route::post('docs/contract/{id}/payment/get', [DocsContractController::class, 'getPayment']);
    Route::post('docs/contract/{id}/additional/get', [DocsContractController::class, 'getAdditional']);
    Route::post('docs/contract/{id}/additional/delete', [DocsContractController::class, 'deleteAdditional']);

    Route::post('docs/contract/payment/{id}/delete', [DocsContractController::class, 'deletePayment']);

    Route::group(['middleware' => ['permission:create_polling']], function () {
        Route::post('polling/store', [PollingController::class, 'store']);
        Route::post('polling/{id}/delete', [PollingController::class, 'destroy']);
    });
    Route::post('polling/{id}/update', [PollingController::class, 'update']);
    Route::post('polling/comment/store', [PollingController::class, 'storeComment']);

    Route::post('polling/list', [PollingController::class, 'list']);
    Route::post('polling/last', [PollingController::class, 'last']);

    Route::post('polling/{id}/comment', [PollingController::class, 'comments']);
    Route::post('polling/{id}/comment/delete', [PollingController::class, 'commentDelete']);
    Route::post('polling/{id}/get', [PollingController::class, 'get']);
    Route::post('polling/{id}/count', [PollingController::class, 'choiceCount']);

    Route::post('polling_choice/store', [PollingChoiceController::class, 'store']);
    Route::put('polling_choice/update', [PollingChoiceController::class, 'update']);

    Route::post('department/all', [DepartmentController::class, 'all']);
    Route::post('department/{id}/employee', [DepartmentController::class, 'getEmployee']);

    Route::post('statuses/all', [StatusController::class, 'all']);
    Route::post('profession/all', [ProfessionController::class, 'all']);

    Route::get('export/employee', [ExportController::class, 'employee_export']);
    Route::get('export/application', [ExportController::class, 'application_export']);

    Route::group(['middleware' => ['permission:create_gallery']], function () {
        Route::post('gallery/store', [GalleryController::class, 'store']);
        Route::delete('gallery/{id}', [GalleryController::class, 'destroy']);
        Route::post('gallery/catalog/store', [GalleryCatalogController::class, 'store']);
        Route::post('gallery/{catalog_id}/delete', [GalleryController::class, 'destroy']);
    });

    Route::post('gallery/{catalog_id}/get', [GalleryController::class, 'get']);
    Route::post('gallery/catalog', [GalleryCatalogController::class, 'all']);

    Route::post('learning/list', [LearningMaterialsController::class, 'index']);
    Route::post('learning/{id}/get', [LearningMaterialsController::class, 'show']);
    Route::post('learning/{id}/delete', [LearningMaterialsController::class, 'destroy']);
    Route::post('learning/store', [LearningMaterialsController::class, 'store']);
    Route::post('learning/{id}/update', [LearningMaterialsController::class, 'update']);
    Route::post('learning/catalog/store', [LearningMaterialsController::class, 'storeCatalog']);
    Route::post('learning/catalog', [LearningMaterialsController::class, 'catalog']);
    Route::post('learning/catalog/{id}/get', [LearningMaterialsController::class, 'catalogDetail']);
    Route::post('learning/catalog/{id}/delete', [LearningMaterialsController::class, 'catalogDelete']);
    Route::post('learning/viewer/store', [LearningMaterialsController::class, 'storeViewer']);

    Route::post('booking/conference/store', [BookingController::class, 'storeConference']);
    Route::post('booking/conference/today', [BookingController::class, 'getTodayConference']);
    Route::post('booking/conference/today/last', [BookingController::class, 'getLastTodayConference']);
    Route::post('booking/{id}/conference/delete', [BookingController::class, 'deleteConference']);

    Route::post('npa/store', [NPALinkController::class, 'store']);
    Route::post('npa/{id}/delete', [NPALinkController::class, 'delete']);
    Route::post('npa/list', [NPALinkController::class, 'list']);

    Route::post('project/store', [ProjectController::class, 'store']);
    Route::post('project/list', [ProjectController::class, 'list']);
    Route::post('project/{id}/get', [ProjectController::class, 'get']);
    Route::post('project/{id}/update', [ProjectController::class, 'update']);
    Route::post('project/{id}/delete', [ProjectController::class, 'delete']);
    Route::post('project/employee/store', [ProjectController::class, 'storeEmployee']);
    Route::post('project/employee/remove', [ProjectController::class, 'removeEmployee']);
    Route::post('project/employee/invite', [ProjectController::class, 'inviteEmployee']);

    Route::post('message/send/project', [ProjectChatController::class, 'store']);
    Route::post('message/delete/project/{id}', [ProjectChatController::class, 'delete']);
    Route::post('message/get/project', [ProjectChatController::class, 'get']);
    Route::post('message/get/files/project', [ProjectChatController::class, 'files']);

    Route::get('export/agenda', [ExportController::class, 'agenda_export']);
    Route::post('agenda/list', [AgendaController::class, 'list']);
    Route::post('agenda/store', [AgendaController::class, 'store']);
    Route::post('agenda/{id}/update', [AgendaController::class, 'update']);
    Route::post('agenda/{id}/get', [AgendaController::class, 'get']);
    Route::post('agenda/check', [AgendaController::class, 'check']);
    Route::post('agenda/{id}/delete', [AgendaController::class, 'destroy']);
    Route::post('agenda/protocol/store', [AgendaProtocolController::class, 'store']);
    Route::post('agenda/{id}/protocol/get', [AgendaProtocolController::class, 'get']);
    Route::post('agenda/{id}/protocol/file', [AgendaProtocolController::class, 'file']);
    Route::post('protocol/list', [AgendaProtocolController::class, 'list']);

    Route::post('notification/list', [NotificationController::class, 'list']);
    Route::post('notification/store', [NotificationController::class, 'store']);
    Route::post('notification/clear', [NotificationController::class, 'clear']);
    Route::post('notification/{id}/check', [NotificationController::class, 'check']);

    Route::post('priority/all', [ApplicationController::class, 'priority']);


   Route::group(['middleware' => ['permission:read_notary']], function () {
      Route::prefix('notary')->group(function () {
         Route::get('/', [NotaryController::class, 'getWithFilter']);
         Route::get('/{id}', [NotaryController::class, 'getById']);
         Route::delete('/{id}', [NotaryController::class, 'delete']);
      });
      Route::get('notary_all', [NotaryController::class, 'getAll']);
      Route::get('/notary_regions', [NotaryController::class, 'getRegions']);
      Route::post('/notary_import', [NotaryController::class, 'import']);
      Route::post('/notary_generate', [NotaryController::class, 'generate']);
      Route::get('/notary_generate', [NotaryController::class, 'getAllGenerate']);
   });

    Route::group(['middleware' => ['permission:read_full_cycle']], function () {
        Route::prefix('full_cycle')->group(function () {
            Route::get('/', [FullCycleController::class, 'getWithFilter']);
            Route::get('/{id}', [FullCycleController::class, 'getById']);
            Route::delete('/{id}', [FullCycleController::class, 'delete']);
        });
        Route::get('full_cycle_all', [FullCycleController::class, 'getAll']);
        Route::post('/full_cycle_import', [FullCycleController::class, 'import']);
        Route::post('/full_cycle_generate', [FullCycleController::class, 'generate']);
        Route::get('/full_cycle_generate', [FullCycleController::class, 'getAllGenerate']);
    });

    Route::group(['middleware' => ['permission:create_role']], function () {
        Route::prefix('user')->group(function () {
            Route::post('list', [\App\Http\Controllers\UserController::class, 'list']);
            Route::post('{id}/update', [\App\Http\Controllers\UserController::class, 'update']);
            Route::post('{id}/get', [\App\Http\Controllers\UserController::class, 'get']);
        });

        Route::prefix('role')->group(function () {
            Route::post('permissions', [RoleController::class, 'permissions']);
            Route::post('list', [RoleController::class, 'list']);
            Route::post('store', [RoleController::class, 'store']);
            Route::post('{id}/update', [RoleController::class, 'update']);
            Route::post('{id}/get', [RoleController::class, 'get']);
            Route::post('{id}/delete', [RoleController::class, 'destroy']);
        });
    });

    Route::get('/export/knowledge/not_viewed', [ExportController::class, 'export_informed']);

});

Route::prefix('sanctum')->namespace('API')->group(function () {
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);
    Route::post('token', [AuthController::class, 'token']);
});
